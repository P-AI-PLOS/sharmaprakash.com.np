---
title: "I Asked for a Fix. The Factory Said No."
date: "2026-12-23T18:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "A production error, an agent run of under 13 minutes, and no commit. Why my factory is allowed to answer with a report instead of a pull request, and what it has to measure first."
tags: ["AI agents", "software factory", "sindri", "debugging"]
cover: "/images/blog/generated/covers/2026-12-23-the-factory-said-no.png"
thumb: "/images/blog/generated/thumbs/2026-12-23-the-factory-said-no.png"
use_featured_image: true
draft: false
---

At 00:34:02 on 23 December 2026, Nepal time, a Google sign-in callback in Leave Balance returned a 500. Leave Balance is my own leave management product, and this was production. The error happened once.

At 11:09 that morning my factory started work on it. At 11:21 it finished. It had written no code. Its answer was that the bug was already fixed, with the measurements to show it.

I think that was the right result. A coding agent needs a respectable way to change nothing, and most of this post is about what "respectable" has to include.

## What happened that night

The factory is called Sindri. It takes a described change, runs a coding agent with nobody steering, and normally delivers a pull request. [How Sindri works](https://www.tokdio.com/blog/how-sindri-works/) has the whole picture.

| Time | Event |
|---|---|
| 00:34:02 | The callback returns a 500 in production |
| 00:43 | The intake turns the tracked error into an issue, unassigned |
| 00:47:53 | A change that fixes it reaches the main branch, made for a different reason |
| 01:11 | The deploy carrying that change finishes |
| 11:09 | I have assigned the issue, and the run starts |
| 11:21 | The run ends with a report and no commit |

The issue was unassigned on purpose: at the time, a person had to assign it before the factory may start. Nobody did for about ten hours. That gap got its own fix later the same day, which is where the second case comes from.

Look at the third row. The fix landed about 14 minutes after the error, and about five minutes after the issue was filed. Whoever merged it was not responding to this error. So for most of those ten hours the issue described a bug that the current code no longer had.

Then I handed that issue to an agent.

## What it did instead of guessing

The easy mistake here is to believe the issue. It says there is a 500, so an agent goes looking for something to change around the sign-in callback, and it will probably find something. An extra guard, or a wider rescue. The tests may well pass either way.

The opposite mistake is also easy. The agent sees a recent commit that looks related, says "already fixed", and stops. That is a guess too, only cheaper.

This run did neither. It treated "already fixed" as a claim it had to test:

- It ran four forms of the failing request against older code, from before the fix. All four returned a 500.
- It ran the existing test against the code that was live when the error happened. The test failed with a 500.
- It ran the same requests and the same test on the current code. All of them redirected to the failure page, with no 500.
- It ran 76 related tests on the current code. They passed.

The first two results matter most. A request that works today proves little on its own, because you may have the wrong request. Once the same request fails on the old code and works on the new code, you have the bug in your hands, and you have seen it go away.

The run took just under 13 minutes, over 12 replies. It used 599,000 tokens, of which 484,000 were cache reads. That is what "no" cost this time.

## What the report admitted

The report also listed what it had not checked. It had not run the full CI. It could not confirm that the deployment had succeeded.

The second gap is a serious one. "Fixed on the main branch" and "fixed for the person trying to sign in" are separate facts, and the agent could only see the first. I checked the deploy myself. It had finished at 01:11.

A report that simply said "resolved" would have hidden that. The list of unchecked things told me which part of the job was still mine.

## How it is allowed to say no

My rule 1 says the factory delivers a pull request. An agent that lives under that rule has a reason to produce a change whether or not one is needed. So the rule has one written exception, and it takes two pieces of text to use it.

The issue has to permit it. This one said:

> If the code here cannot cause it, say so and change nothing.

The factory's standing brief then sets the price. The agent may write a no-change report only if it has measured the case. Reading the code and forming an opinion does not qualify.

There is also a rule about credit. My scoreboard does not count a no-change report as a delivered pull request. If it did, "nothing to do" would become the cheapest way for the factory to look productive. The attempt is recorded as a run, the report comes to me, and I decide whether it answers the issue.

## The second case

The same minute had produced a second error on Google sign-in, filed as its own issue. By the afternoon I had changed the rule so that errors from this source start by themselves, at most three a day, with a person merging anything that comes out. This issue was the first to go that way. Nobody assigned it. The run started at 16:18, about fifteen and a half hours after the issue was filed.

It reached the same answer by the same route. On the code from before the release, the request returned a 500 with the reported exception. On the current code it redirected. 61 related examples passed. The run ended after 9 minutes 38 seconds with no commit, 13 replies and 740,000 tokens. It also checked that this was not simply the first issue again: it was a different failure in a different place. And it said once more that it had not checked the deploy. I accepted the report and closed it.

## Two outside views

Spotify's engineers rank the ways a background agent can fail in [a December 2025 post](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3). An agent that fails to produce a pull request is "a minor annoyance". The one they call the most serious error is a pull request that passes CI but is functionally incorrect.

An unnecessary fix is a close relative of that last one. It passes CI, and it looks like work. Somebody has to review it, and afterwards the code contains a guard against a problem it does not have.

Dan Mindru, in a [guest post on Sentry's blog](https://blog.sentry.io/57-bugs-to-1/) from July 2026, puts the other half in one line: "if the agent can't verify, the task is not done." Mindru is writing about fixes, and about giving agents an environment where they can run the broken flow. I would apply the same sentence to refusals. An agent that cannot verify "nothing to do" has not finished either.

## What is still missing

**Built, and used on both runs:** the permission in the issue text, the measured no-change report, and the scoreboard rule.

**Built that day, and not yet proven:** memory of past decisions. When I first wrote this, a run was told nothing about what I had decided earlier. If I chose some odd behaviour on purpose, and an error later described it as a bug, the agent could reproduce the "problem", measure everything and "fix" something I did deliberately. The measurements would be correct, so the measurement rule would not protect me. An issue that starts by itself now carries earlier issues, my decisions on them and the open pull requests, and a run may end by saying the report is a duplicate or that the behaviour is by design. I have not yet seen it stop a fix of something deliberate.

**Still done by a person:** checking that a fix which exists in the code has reached production. On the first run that was me.

And this is two runs, on errors from the same minute. They show that the exception can work. They do not tell me how often an agent will claim "no change" when a change was needed, and I have no number for that.

## Try this in your own setup

Open the instructions file your coding agent reads and add one sentence that permits "no change", with the proof attached. Something like this:

```text
If the code here does not cause the problem, change nothing and say so.
Show the request or test that fails on the old code and passes on the
current code, and list what you did not check.
```

Then give it a bug you know you have already fixed, and see whether it brings you a measurement or a patch.

Sindri is not open to download yet. If you want to hear when it is, [join the waiting list](https://www.tokdio.com/sindri/).
