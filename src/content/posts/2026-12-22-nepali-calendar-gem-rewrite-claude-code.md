---
title: "One Prompt, Fourteen Nudges: Rewriting a Ruby Gem From 2,656 µs to 1.7 µs"
date: "2026-12-22T23:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "I asked Claude Code to 100x a small Nepali calendar gem. It took one prompt, fourteen short follow-ups, and a record of the old gem's answers to check the new one against."
tags: ["AI agents", "Claude Code", "Ruby", "Rails", "open source", "Nepali calendar", "performance"]
cover: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
thumb: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
use_featured_image: true
draft: false
---

A friend told me our Nepali calendar gem could be a hundred times better and faster if DHH had written it. So I pasted the repo link into Claude Code and asked for exactly that. One line, no spec.

The gem is `nepali_calendar`. Our leave-management and payroll apps both use [our fork](https://github.com/TruemarkDev/nepali_calendar) of [the original](https://github.com/lalusaud/nepali_calendar) to turn Gregorian (AD) dates into Bikram Sambat (BS) ones, the calendar Nepal runs on, and back again. Claude Fable 5.2 took the lead and handed pieces to Opus and Sonnet subagents, and I kept sending short follow-ups. Fourteen so far, counting the one that said the first version of this opening sounded like AI.

## The opening prompt

This is exactly what I typed:

> https://github.com/TruemarkDev/nepali_calendar we use this library in our leave balance.. My cracked engineer friend says this library can be written 100x better and faster if dhh would have written it, can you 100x the repo?

Not a careful prompt. Nothing in it says what "better" means.

## What was wrong with the old code

The old gem gave mostly right answers in a very expensive way.

- **It walked one day at a time.** Every conversion counted forward from 1 January 1944. For a date in 2026, that is about 30,000 loop steps.
- **It loaded all of Rails and Active Support**, even to convert a single date in a plain Ruby script.
- **A normal `rescue` missed its invalid-date errors**, because they were instances of Ruby's `Exception` class. 4 of its 38 specs were also failing on `master`.

The heart of it looked like this, trimmed:

```ruby
while days != 0
  day += 1

  if day > NepaliCalendar::BS[year][month]
    month += 1
    day = 1
  end
  # ...roll the year over, track the weekday
  days -= 1
end
```

## What replaced it

The new code builds a table of month start days once, then looks dates up in it.

The table covers BS 2000 to 2090, which is 1,092 months. Finding a date is a binary search:

```ruby
index = MONTH_STARTS.bsearch_index { |month_start| month_start > julian_day } - 1
[FIRST_YEAR + (index / 12), (index % 12) + 1, julian_day - MONTH_STARTS[index] + 1]
```

`julian_day` is the Julian Day number, a running count of days that gives every calendar date one integer (22 December 2026 is 2461397).

There is also a nicer API: an immutable `BsDate`, `Month` and `FiscalYear` objects, and `Date#to_bs`.

```ruby
Date.new(2025, 12, 22).to_bs   # => #<NepaliCalendar::BsDate 2082-09-07>
```

The 1.x method calls still work, so the apps should not have to rewrite their calls to upgrade. The new version has no runtime dependencies and needs Ruby 3.3 or later.

## The numbers

Three of the four timed operations passed 100x, and one did not.

Time per call on Ruby 4.0.10, Apple Silicon:

| Operation | Old (1.0.1) | New (2.0.0) | Roughly |
| --- | ---: | ---: | ---: |
| AD to BS | 2,656 µs | 1.7 µs | 1,570x faster |
| BS to AD | 91 µs | 1.4 µs | 63x faster |
| Fiscal year list | 10,506 µs | 32 µs | 325x faster |
| `require` outside Rails | 523 ms | 2.5 ms | 210x faster |

And the repository itself:

| | Before | After |
| --- | --- | --- |
| Specs | 38 examples, 4 failing | 155 examples, 0 failing |

RuboCop now reports no offences.

The rewrite itself is one commit: 52 files, 2,529 lines added and 1,046 removed. It is in [pull request #7](https://github.com/TruemarkDev/nepali_calendar/pull/7), along with the release workflow and the renames that came later. It was merged on 22 December 2026.

## How we knew it was right

Before any new code was written, the old gem's answer for every day from April 1943 to April 2034 was recorded.

That is 33,258 AD dates and 33,238 BS dates. It took the old gem about 92 seconds. The rewrite was then compared against that record.

Every in-range date matched, apart from differences at the edges. Each of those was an old bug:

| Where | What the old gem did |
| --- | --- |
| The first month of BS 2000 | Was one day late for the whole month |
| 1943 | Returned nothing for 263 valid days |
| 14 April 2034 | Returned a date in BS 2091, a year its table does not contain |

Then both apps' own date-handling code was run on the old gem and the new one. That was 81,867 comparisons, with the same result. The leave app's 762 calendar-related test examples also passed on the new gem.

This is the step I would copy into any rewrite. The old code is a free test oracle, as long as you capture its answers first. You still have to read each difference and decide which side is wrong.

## What the follow-ups changed

Here is what I typed after that first prompt, in order and paraphrased:

| # | What I asked for | What it changed |
| :---: | --- | --- |
| 1 | Once the rewrite and plan exist, let Sonnet fix the tests. Work with Opus and Sonnet subagents instead of doing everything yourself. | One model doing it all became a lead with helpers |
| 2 | Set up Claude project and agent guidelines, the best static linters, and engineering practice like Airbnb or Shopify | The repo got rules for whoever works on it next |
| 3 | Shopify style is fine, keep going | One style choice, settled |
| 4 | Use double quotes only when a string is interpolated, and make a rule for it | My taste, written down as a linter rule |
| 5 | Keep going, and fix the calendar edges once the lint agent is done | Edge bugs queued behind the linting work |
| 6 | Make those enhancements if it is better architecture, and update the README | Improvements and docs |
| 7 | Commit, push, open the PR, and have Sonnet write this post | Delivery |
| 8 | Have Opus upgrade the leave app to version 2 and open a PR | Still in progress as I write this |
| 9 | Will the gem release itself, the way another project of mine does? Have Sonnet build that into CI. | A release workflow |
| 10 | Have Opus do the same upgrade for the payroll app | Also still in progress |
| 11 | Have Opus make the cover image and publish this post | The page you are reading |
| 12 | What does `jd` mean here? Make it a rule that every name says what it is. | A rename to `julian_day`, plus linter rules that reject one- and two-letter names |
| 13 | Merge the gem's pull request once that rename is pushed | Merged, and v2.0.0 released itself |
| 14 | The opening of this post sounds like AI | The opening you read, and edits further down |

None of these is long or clever. Mostly I was picking: which style guide, what next.

Number 12 started with me reading the lookup snippet above, which said `jd` at the time, and asking what it meant. One question about one variable became a naming rule for the whole repo. Only `bs` and `ad` are exempt.

## Letting the gem release itself

Nudge 9 means nobody has to cut a release by hand. A workflow runs on every push to the default branch, and if a file that ships in the gem has changed, it works out the next version and builds the gem. It stages a draft release, pushes the tag in one atomic push, and publishes last.

A dry run on the pull request picked v2.0.0 as the first release. Then I had the pull request merged, and the real run published [v2.0.0](https://github.com/TruemarkDev/nepali_calendar/releases/tag/v2.0.0) 50 seconds later.

## Who did what

- **Fable** wrote the rewrite and the comparison harness.
- **Opus** reviewed it independently. It also has the two app upgrades, and it made the cover image and published this post.
- **Sonnet subagents** wrote the README, running every example before including it. They set up RuboCop with the Shopify style, a lefthook config and a CI lint job. They wrote `AGENTS.md` and the Claude Code hooks, skills and subagents. Then they applied the review fixes, with specs, and built the release workflow.

Opus found no wrong conversions. It did find these:

- **A CI break.** The linter gem needs Ruby 3.3, while CI still tested 3.2.
- **A few edge cases.**
- **A risk in the leave app.** An impossible date used to crash with a 500. With the new gem, the app's own `rescue` would quietly turn it into a blank, and that blank could be saved.

So the gem raises a better error now, and in the leave app that better error would have hidden the problem.

## What did not go smoothly

- The first attempt to run the leave app's tests was stopped by the app's own guard against cleaning a non-test database. It was rerun the way the guard said to.
- The payroll app's local test suite fails 265 of 406 examples for a reason unrelated to the gem, on both versions. So it proved very little.
- Two agents both added the same linter rule, and the duplicate had to be removed.
- Ruby 3.3 and 3.4 were never tested locally. That gap stayed open until the pull request's CI ran on GitHub, where lint and the tests on Ruby 3.3, 3.4 and 4.0 passed.

## What I would do the same way next time

1. **Record the old behaviour first.** Compare every answer, then explain every difference.
2. **Give each agent its own files.** The duplicate linter rule shows what overlap looks like.
3. **Get an independent review.** The author of a change is a poor judge of what it breaks.
4. **Say what was not checked.** If a test was not run, write "not run".

## Where it stands

The gem is out. The leave and payroll upgrades are both still in progress as I write this, with no result to report yet.
