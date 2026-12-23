---
title: "The First Run Lasted 45 Seconds: How I Ended Up With a Software Factory"
date: "2026-12-23T13:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "I wanted my coding agent to work without me. First I became the glue, then I became the person who fixes Hermes, and then I wrote a small program with a lot of rules. This is what the rules cost and what they gave back."
tags: ["AI agents", "software factory", "sindri", "Claude Code", "homelab"]
cover: "/images/blog/ai/how-i-ended-up-with-a-software-factory.png"
thumb: "/images/blog/ai/how-i-ended-up-with-a-software-factory.png"
use_featured_image: true
draft: false
---

On 1 December I sent the first job to a program I had written to run a coding agent without me. It failed after 45 seconds and left nothing behind to look at.

In the 23 days since, the same program, which is called Sindri, has put more than 260 merged changes into 14 of our own codebases. About 100 of those went into Sindri itself, so discount them as you like. This morning it also spent four hours waiting for something that was never going to happen. Both of those are true, and I don't think either one makes sense without the other.

This is how I got here.

## I was the glue

It began with Claude Code, which I used all day and still do. Over time I had built up a pile of custom agents and skills for it, with hooks to hold them together. As a tool that I sat in front of, it was good. I would describe something, watch, correct it, and get working code.

Then I looked at what I was doing between the good parts. I started the session. I noticed when it had stalled. I opened the pull request, waited for CI, read the failure, pasted it back in and asked for another go. None of that needed me in particular. It needed somebody, and I was the one sitting there.

The agent wrote the code and I carried it from one place to the next. The faster the agent got, the more carrying there was.

What I wanted was modest. I wanted to write a message, go and do something else, and find a pull request when I came back. If it couldn't manage that, I wanted a sentence telling me why.

## Then I was the one fixing Hermes

I already had Hermes in my homelab. It is an open-source assistant that takes messages, keeps schedules and runs jobs. I had a thing that could write code and a thing that was awake all night, so I connected them.

Sometimes it worked. The other times are the reason for this post.

When an unattended job failed, there were three places to look. The assistant had its own state. The coding agent had its session. Between them was whatever I had written to join them up. A failure was usually a bit of each, and I had to pull the three apart before I could even say what had gone wrong. That regularly took longer than the job would have taken me by hand.

So I had automated the coding and given myself a new occupation, which was mending the automation.

It was not really Hermes's fault. Hermes is good at conversation, at deciding what should happen and at telling people about it. I had asked it to also be the machinery, and machinery should be dull. I like Hermes because it isn't.

## A small dull program

The way out was to take the machinery away from the assistant and put it in a program of its own.

That program is Sindri. It is written in Rust and it has very little personality. It takes an issue, makes a fresh clone, runs an agent in it, pushes the branch, opens the pull request, waits for CI and writes down what happened. The agent makes commits. It isn't given the push, and it doesn't decide what comes next.

Hermes kept the part it was good at. The two of them now talk only through the git server: Hermes files an issue, Sindri leaves a note. Neither one reaches inside the other. Claude Code went back to being the place where I think, with me in front of it. Nothing got thrown away. I had just been using each tool for its neighbour's job.

If you want the tour of what it does today, [that is on the Tokdio site](https://www.tokdio.com/blog/how-sindri-works/). Here I would rather talk about the rules, because the rules are where most of the work went.

## What the rules cost

There are thirteen of them. Two have cost me the most.

The first says that when a run fails, I may not finish the work myself. The failure is treated as a bug in the factory. I fix the factory, and the job goes again from the beginning.

On paper that sounds principled. In practice it means looking at a branch that is nearly done and leaving it alone. I could finish it myself. Instead I go and work out why the factory couldn't, which is usually the longer job. The first run is the simplest example. It died in 45 seconds, and the job I had given it was not the interesting part any more. The 45 seconds were.

The second says that no clock ever stops a run. I wrote it because a slow agent and a dead one look the same from outside, and I didn't want to kill four hours of good work on a hunch.

Then one day an agent sat for more than two hours without a single open connection. It held the lock on its machine, and other jobs queued up behind it. The process was alive. By my own rule that meant leave it, so I left it, and the queue didn't move because of something I had written down myself.

I still think it is the right rule. It is just not a free one.

## The loop that vanished

Not everything ended in a tidy lesson.

One roadmap had 24 changes in it, to be built in order. At change 22 it stopped. The loop that was supposed to wake up and carry on was simply gone.

I got it moving again by deleting four of the factory's own bookkeeping comments by hand. It picked up from there and went on. I never found out where the loop went. I could give you a theory that sounds reasonable, but I have been wrong with a reasonable theory before. [My write-up of last week](https://sharmaprakash.com.np/ai/a-week-of-sindri-factory-work/) is largely about one of those.

What bothered me more was how I found out. Nothing told me. I happened to look. When I went back through the failures I had written down, most of them had that in common: the factory had stopped, or was running old code, and the first to notice was me.

There is a patrol now that does the noticing. It has been on the job for three days, so I am not declaring victory.

## This morning

Which brings me to 23 December, when the factory gave me two more for the collection before lunch.

The first one started in the night. Sindri asked our git server to create a pull request, and the server timed out. It had created the pull request anyway, but the event that starts CI got lost on the way. So there was a pull request with no tests running and none on their way.

Sindri didn't know that. At 04:21 it sat down to wait for the results. At 08:21 it was still waiting.

I have some sympathy. "Nothing yet" and "nothing ever" look identical if nobody has told you how long is too long, and I hadn't told it. One empty commit was enough to wake CI up. An empty commit is exactly what it sounds like: no files, only a nudge.

Then the first rule did its work. The factory wrote its own lasting fix, so that a missing test run gets noticed and nudged. I reviewed it and merged it before noon. I haven't yet seen it meet the real thing.

The second one was mine alone. Leave Balance, one of our products, had hit a sign-in error in production during the night. The error was caught and filed, and then it waited about ten hours, because the setup needed a person to assign it and no person had. The person was me. I had put that step in.

Once I assigned it, the answer took 13 minutes. Sindri ran 76 tests and reported that the error was already fixed, so it had changed nothing. An agent that can say "there is nothing to do here" and show its working is worth more to me than one that always finds something to edit.

But ten hours and 13 minutes is a silly pair of numbers. The slow part of my factory was the bit with me in it. The more polished version of that story, about [why customers find bugs first](https://www.tokdio.com/blog/your-customers-find-the-bugs-first/), is one I wrote for work. This is the version where the slow part has my name on it.

## What the rules gave back

I have complained about the rules, so here is the other column.

Because I may not patch a run by hand, the time I would have spent finishing jobs has gone into the thing that does the jobs. On any single day that looks inefficient. Over 23 of them it adds up.

Because CI is the only judge, I have stopped reading the agent's account of how well it did. Agents are cheerful about their own work. I look at whether the checks passed.

Because every run writes a record, I can look things up instead of remembering them. I can tell you it was 04:21 and 45 seconds because it was written down at the time, by something with no interest in looking good.

And the results have become a bit boring, which was the aim. This month I asked for security updates and had two finished ones back, after 16 and 20 minutes. I wrote about [why that work usually waits](https://www.tokdio.com/blog/security-updates-that-do-not-wait/) separately. For Aegis, our code quality product, the factory built, tested and merged 15 planned features between the evening of 20 December and 11 in the morning on the 23rd. That one is in [the post about roadmaps](https://www.tokdio.com/blog/your-roadmap-is-stuck-behind-your-team/).

Those 15 features were planned before the factory saw them. A run has nobody to ask, so the questions have to be answered first. I get the strongest model I have to draft the plan and suggest an answer to each open question, and then I go through and agree or overrule. After that a cheaper model can do the typing.

## What it is like now

The work has a different shape. It used to happen inside a session, with me steering. Now more of it is deciding things and writing them down beforehand, and reading what came back afterwards. In between I mostly work on the factory.

It hasn't made me unnecessary, and I am suspicious of anyone who says theirs has. I still notice problems before the factory does. I still get things like this morning. All of it runs on a few ordinary Macs in one estate, mine, so I can't tell you how it behaves in anybody else's.

What has changed is the kind of problem I get. In the beginning a failure meant that a job didn't get done. Now it usually means the factory has learned to do one more thing, and the next surprise is a little further along. Forty-five seconds, then change 22 of 24, then four hours of polite waiting.

I started all this because I was tired of carrying things between tools. I don't carry much now. I do seem to have become the person who assigns the issues, and after last night I know what to look at next.
