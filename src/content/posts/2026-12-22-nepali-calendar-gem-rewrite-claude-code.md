---
title: "One Prompt, Many Nudges: Rewriting a Ruby Gem From 2,656 µs to 1.7 µs"
date: "2026-12-22T23:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "I asked Claude Code to 100x a small Nepali calendar gem. It took one prompt, a run of short follow-ups, and a record of the old gem's answers to check the new one against."
tags: ["AI agents", "Claude Code", "Ruby", "Rails", "open source", "Nepali calendar", "performance"]
cover: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
thumb: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
use_featured_image: true
draft: false
---

I have been trying to modernize the libraries we depend on, to see which of them could be made to make better sense. Our Nepali calendar gem was an obvious candidate. So I pasted the repo link into Claude Code and asked how much better it would be if DHH had written it. One line, no spec.

The gem is `nepali_calendar`. It turns Gregorian (AD) dates into Bikram Sambat (BS) ones, the calendar Nepal runs on, and back again. We maintain [a fork](https://github.com/TruemarkDev/nepali_calendar) of [the original](https://github.com/lalusaud/nepali_calendar), and two production apps depend on it. Claude Fable 5.2 did the rewrite and handed pieces to Opus and Sonnet subagents while I kept sending short follow-ups. One of those said the first version of this opening sounded like AI.

## The prompt

Here is what I typed, trimmed:

> https://github.com/TruemarkDev/nepali_calendar ... this library can be written 100x better and faster if dhh would have written it, can you 100x the repo?

That is not a careful prompt. It doesn't say what "better" means, or what has to keep working.

## What was wrong with the old code

Mostly it got the right answer, slowly. To convert a date it started at 1 January 1944 and counted forward one day at a time, so a date in 2026 cost about 30,000 trips round this loop (trimmed):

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

It also loaded all of Rails and Active Support, even to convert one date in a plain Ruby script. And it raised its invalid-date errors as bare `Exception`, which a normal `rescue` does not catch. Four of its 38 specs were failing on `master` before anything was touched.

## What replaced it

A table. The gem already knew the length of every month from BS 2000 to 2090, all 1,092 of them. The new code adds those up once, when it loads, into a list of the day each month starts on. Converting a date is then a binary search in that list:

```ruby
index = MONTH_STARTS.bsearch_index { |month_start| month_start > julian_day } - 1
[FIRST_YEAR + (index / 12), (index % 12) + 1, julian_day - MONTH_STARTS[index] + 1]
```

`julian_day` is the Julian Day number, a running count of days that gives every date one integer. 22 December 2026 is 2461397.

The API on top got nicer too. There are immutable `BsDate`, `Month` and `FiscalYear` objects, and `Date#to_bs`:

```ruby
Date.new(2025, 12, 22).to_bs   # => #<NepaliCalendar::BsDate 2082-09-07>
```

The 1.x method calls still work, so existing callers should not have to rewrite anything to upgrade. The gem has no runtime dependencies now and needs Ruby 3.3 or later.

## The numbers

So, 100x? Three of the four things I timed got there. BS to AD was already the cheap direction in the old gem, and it stopped at 63x.

Time per call on Ruby 4.0.10, Apple Silicon:

| Operation | Old (1.0.1) | New (2.0.0) | Roughly |
| --- | ---: | ---: | ---: |
| AD to BS | 2,656 µs | 1.7 µs | 1,570x faster |
| BS to AD | 91 µs | 1.4 µs | 63x faster |
| Fiscal year list | 10,506 µs | 32 µs | 325x faster |
| `require` outside Rails | 523 ms | 2.5 ms | 210x faster |

The specs went from 38 examples with 4 failing to 155 with none failing, and RuboCop reports no offences.

The rewrite itself is one commit: 52 files, 2,529 lines added and 1,046 removed. It went in through [pull request #7](https://github.com/TruemarkDev/nepali_calendar/pull/7), together with the release workflow and the renames that came later, and was merged on 22 December 2026.

## How we knew it was right

Fast and wrong would have been worse than slow, so before any new code existed, the old gem was made to write down its answer for every day from April 1943 to April 2034.

That is 33,258 AD dates and 33,238 BS dates. It took the old gem about 92 seconds. The rewrite was then compared against that record.

Every in-range date matched, except at the edges, and each difference there turned out to be an old bug:

| Where | What the old gem did |
| --- | --- |
| The first month of BS 2000 | Was one day late for the whole month |
| 1943 | Returned nothing for 263 valid days |
| 14 April 2034 | Returned a date in BS 2091, a year its table does not contain |

The old API was also exercised the way downstream code calls it, old against new, and differed only on invalid or out-of-range input.

I would copy this step into any rewrite. The old code is a free test oracle if you capture its answers before you change anything. You still have to read every difference and decide which side is wrong.

## The follow-ups

These are the ones about the gem and this post, in order and paraphrased:

| # | What I asked for | What it changed |
| :---: | --- | --- |
| 1 | Once the rewrite and plan exist, let Sonnet fix the tests. Work with Opus and Sonnet subagents instead of doing everything yourself. | One model doing it all became a lead with helpers |
| 2 | Set up Claude project and agent guidelines, the best static linters, and engineering practice like Airbnb or Shopify | The repo got rules for whoever works on it next |
| 3 | Shopify style is fine, keep going | One style choice, settled |
| 4 | Use double quotes only when a string is interpolated, and make a rule for it | My taste, written down as a linter rule |
| 5 | Keep going, and fix the calendar edges once the lint agent is done | Edge bugs queued behind the linting work |
| 6 | Make those enhancements if it is better architecture, and update the README | Improvements and docs |
| 7 | Commit, push, open the PR, and have Sonnet write this post | Delivery |
| 8 | Will the gem release itself, the way another project of mine does? Have Sonnet build that into CI. | A release workflow |
| 9 | Have Opus make the cover image and publish this post | The page you are reading |
| 10 | What does `jd` mean here? Make it a rule that every name says what it is. | A rename to `julian_day`, plus linter rules that reject one- and two-letter names |
| 11 | Merge the gem's pull request once that rename is pushed | Merged, and v2.0.0 released itself |
| 12 | The opening of this post sounds like AI | The opening you read, and edits further down |

None of these is long or clever. Mostly I was picking: which style guide, what next.

Number 10 is my favourite. I was reading the lookup snippet above, which said `jd` at the time, and I did not know what it stood for. One question about one variable became a naming rule for the whole repo. Only `bs` and `ad` are exempt.

## Letting the gem release itself

Because of number 8, nobody cuts a release by hand any more. A workflow runs on every push to the default branch. If a file that ships in the gem has changed, it works out the next version, builds the gem, stages a draft release, pushes the tag in one atomic push, and publishes last.

On the pull request it ran as a dry run and picked v2.0.0 as the first release. Then the pull request was merged, and the real run published [v2.0.0](https://github.com/TruemarkDev/nepali_calendar/releases/tag/v2.0.0) 50 seconds later.

## Who did what

Fable wrote the rewrite and the comparison harness. Opus reviewed it without having written any of it, and later made the cover image and published this post.

Sonnet subagents got the jobs with clear edges. They wrote the README, running every example before it went in. They set up RuboCop with the Shopify style, a lefthook config and a CI lint job, and wrote `AGENTS.md` along with the Claude Code hooks, skills and subagents. After the review they applied the fixes, with specs, and built the release workflow.

Opus's review found no wrong conversions. It did catch a CI break (the linter gem needs Ruby 3.3, and CI was still testing 3.2) and a handful of edge cases. If you are upgrading, one thing is worth knowing: errors are ordinary Ruby errors now, so code that rescues broadly should check it is not swallowing a bad date.

## What did not go smoothly

Two agents added the same linter rule, and the duplicate had to be taken out.

Ruby 3.3 and 3.4 were never tested on my machine. That gap stayed open until the pull request's CI ran on GitHub, where lint and the tests on Ruby 3.3, 3.4 and 4.0 passed.

## What I would do the same way next time

1. **Record the old behaviour first.** Compare every answer, then explain every difference.
2. **Give each agent its own files.** The duplicate linter rule is what overlap looks like.
3. **Get an independent review.** The author of a change is a poor judge of what it breaks.
4. **Say what was not checked.** If a test was not run, write "not run".
