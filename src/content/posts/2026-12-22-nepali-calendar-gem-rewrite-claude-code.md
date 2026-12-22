---
title: "One Prompt, Eight Nudges: Rewriting a Ruby Gem From 2,656 µs to 1.7 µs"
date: "2026-12-22T23:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "I asked Claude Code to 100x a small Nepali calendar gem. One prompt started it, about eight short follow-ups steered it, and a record of the old gem's answers showed whether the new one was right."
tags: ["AI agents", "Claude Code", "Ruby", "Rails", "open source", "Nepali calendar", "performance"]
cover: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
thumb: "/images/blog/ai/nepali-calendar-gem-rewrite-claude-code.png"
use_featured_image: true
draft: false
---

One prompt started a rewrite of a small Ruby gem, and about eight short follow-ups steered it. The follow-ups are the interesting part.

The gem is `nepali_calendar`. It converts between Bikram Sambat (BS, the Nepali calendar) and Gregorian (AD) dates. A leave-management app and a payroll app use [our fork](https://github.com/TruemarkDev/nepali_calendar) of [the original](https://github.com/lalusaud/nepali_calendar).

I used Claude Code, with Claude Fable 5.2 leading and Opus and Sonnet subagents helping.

## The opening prompt

This is exactly what I typed:

> https://github.com/TruemarkDev/nepali_calendar we use this library in our leave balance.. My cracked engineer friend says this library can be written 100x better and faster if dhh would have written it, can you 100x the repo?

It isn't a careful prompt. It has no spec, no constraints and no definition of "better".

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
index = MONTH_STARTS.bsearch_index { |start| start > jd } - 1
[FIRST_YEAR + (index / 12), (index % 12) + 1, jd - MONTH_STARTS[index] + 1]
```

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
| Specs | 38 examples, 4 failing | 148 examples, 0 failing |

RuboCop now reports no offences.

The change is one commit: 52 files, 2,529 lines added and 1,046 removed. It is in [pull request #7](https://github.com/TruemarkDev/nepali_calendar/pull/7), which is open and not merged as I write this.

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

The first prompt got a rewrite, and the follow-ups turned it into a project I would want to maintain.

Here they are in order, paraphrased:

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

None of these is long or clever. Most are a decision only I could make, such as which style guide, what to do next, or when to ship.

## Who did what

Each agent had a clear job, and one of them had the job of doubting the others.

- **Fable** wrote the rewrite and the comparison harness.
- **Opus** reviewed it independently.
- **Sonnet subagents** wrote the README, running every example before including it. They set up RuboCop with the Shopify style, a lefthook config and a CI lint job. They wrote `AGENTS.md` and the Claude Code hooks, skills and subagents. Then they applied the review fixes, with specs.

The review was worth it. Opus found no wrong conversions, but it did find these:

- **A CI break.** The linter gem needs Ruby 3.3, while CI still tested 3.2.
- **A few edge cases.**
- **A risk in the leave app.** An impossible date used to crash with a 500. With the new gem, the app's own `rescue` would quietly turn it into a blank, and that blank could be saved.

Look at the last one. The gem now raises a better error, and that is exactly what would have hidden the problem in the app.

## What did not go smoothly

A few things went wrong or stayed unproven.

- The first attempt to run the leave app's tests was stopped by the app's own guard against cleaning a non-test database. It was rerun the way the guard said to.
- The payroll app's local test suite fails 265 of 406 examples for a reason unrelated to the gem, on both versions. So it proved very little.
- Two agents both added the same linter rule, and the duplicate had to be removed.
- Ruby 3.3 and 3.4 were never tested locally. That gap stayed open until the pull request's CI ran on GitHub, where lint and the tests on Ruby 3.3, 3.4 and 4.0 passed.

## What I would do the same way next time

Four habits did most of the work, and none of them depends on a clever prompt.

1. **Record the old behaviour first.** Compare every answer, then explain every difference.
2. **Give each agent its own files.** The duplicate linter rule shows what overlap looks like.
3. **Get an independent review.** The author of a change is a poor judge of what it breaks.
4. **Say what was not checked.** "Passed" and "not run" should never look the same.

The opening prompt asked for 100x. What made the result trustworthy was less exciting: a record of the old gem's answers, a second reviewer, and a short list of things still unverified.
