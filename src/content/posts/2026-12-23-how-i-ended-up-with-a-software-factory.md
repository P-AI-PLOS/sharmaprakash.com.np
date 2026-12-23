---
title: "Discipline Is What Makes a Software Factory Finish"
date: "2026-12-23T13:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "I tinkered with agents for months and nothing reached the finish line on its own. Then I wrote thirteen rules, put them in ordinary software, and got out of the way. Here are the rules, and why newer models make them more useful."
tags: ["AI agents", "software factory", "sindri", "Hermes", "Claude Code", "homelab"]
cover: "/images/blog/ai/how-i-ended-up-with-a-software-factory.png"
thumb: "/images/blog/ai/how-i-ended-up-with-a-software-factory.png"
use_featured_image: true
draft: false
---

On 1 December I sent the first job to a program I had written to run a coding agent without me. It failed after 45 seconds.

I could have done that job by hand. Instead I fixed the program and sent the job again.

In the 23 days since, that program, which is called Sindri, has put more than 260 merged changes into 14 of our own codebases. About 100 of those went into Sindri itself. The model writing the code was available to everyone the whole time. What changed was the discipline around it.

## Months of tinkering, nothing finished

It began with Claude Code, my own pile of agents, skills and hooks, and me in the chair. That worked well for as long as I sat there. I started the session, noticed when it stalled, opened the pull request, read the CI failure, pasted it back and asked again. The agent wrote the code. I was the glue.

So I connected it to Hermes, the open-source assistant in my homelab that takes messages and runs jobs. Now it could work at night.

What it could not do was finish. A job would get most of the way and stop. I would step in, finish it by hand, adjust an agent, tweak a skill, and feel productive. The next job would stop somewhere else and I would step in again. I got very good at tinkering with Hermes, and the factory never once crossed the finish line by itself.

It took me too long to see why. Every time I rescued a job, I hid the reason it had failed. The system never had to get better, because it had me.

## The rule that changed it

So I wrote down a rule: **when a run fails, nobody finishes the work by hand.** The failure is a bug in the factory. Fix the factory, then run the same job again from the start.

If you want a factory that runs without you, this rule is not optional. As long as you are allowed to rescue it, you are a part of the machine, and it will always stop at the part that is you.

It feels slow for a week. Then it starts to pay. This morning is an example. Sindri waited four hours for test results that were never going to come, because our git server had lost the event that starts them. I got that one pull request moving with a comment that told the run to push an empty commit, so by my own scoreboard the run does not count. Then the gap went back to the factory as a job. It wrote its own fix, I reviewed it, and it was merged before noon. That particular hole is closed for every job after it, in every codebase.

The hole was that the program could not tell "nothing yet" from "never", so an empty answer only ever meant "keep waiting". Now, if no check has reported after ten minutes, it pushes one empty commit to start the tests, once; that rule has been tested against a stand-in server but has not yet met a real lost event, so I cannot say it works in production.

A rescue helps one job. A fix to the factory helps all of them.

[![Two paths. Rescue the job: a job fails, I finish it by hand, the next job fails at the same place, and round again. Fix the factory: a job fails, the factory gets fixed, the same job runs again, and the hole is closed for every job after.](/images/blog/ai/factory-rescue-or-fix.svg)](/images/blog/ai/factory-rescue-or-fix.svg)

## The thirteen rules

Here they are, in plain words. None of them is clever. The value is in having no exceptions on a bad day.

| | Rule | What it protects |
|---|---|---|
| 1 | A request goes in, a pull request comes out | One job, done completely |
| 2 | No human steers a run | It has to work without me |
| 3 | A failed run is a factory bug | Every failure makes it better |
| 4 | CI is the only judge | The agent's opinion of its own work counts for nothing |
| 5 | Every run starts clean | Yesterday's mess cannot leak into today |
| 6 | Runs keep no hidden state | Any run can be repeated or thrown away |
| 7 | The agent and the model are settings | I can swap either one |
| 8 | Fail loudly | A quiet failure is the expensive kind |
| 9 | The factory merges only what it is allowed to | Trust is given per codebase, by me |
| 10 | Measured by merged pull requests | Activity is not progress |
| 11 | A new part must remove a failure I have measured | It stays small |
| 12 | Look for an existing tool before building one | I maintain less |
| 13 | Prove it locally first, and only until the factory is up | After that, it builds itself |

Rules 2 and 3 are the ones people want to bend, and I understand why. The branch is right there, nearly done. Rule 11 is the one that has saved me the most work, because every idea for a new part now has to bring evidence with it.

## Boring software in charge, surprising software inside

The second half of the discipline is about who makes the decisions.

A language model is brilliant and it is not repeatable. Ask it to run a process and it will run a slightly different one each time. That is fine in a conversation. In a factory it means that every failure is a new failure, and you can never fix the same thing once.

So Sindri is ordinary software, written in Rust. It decides what happens next. It makes the fresh clone, starts the agent, pushes the branch, opens the pull request, reads the test results, counts the attempts and writes the record. It does this the same way on the first job of the day and the last.

The model works inside one step of that. It reads the code, finds the cause and writes the change, which is the part that needs judgement. It commits. It cannot push, skip the tests or declare itself finished.

[![Six steps of a job in order: request, fresh copy, the model writes the change, your tests, approve or merge, record. Ordinary software runs five of them the same way every time. The model works inside one.](/images/blog/ai/factory-one-model-step.svg)](/images/blog/ai/factory-one-model-step.svg)

I want surprises in the solution. I do not want any in the process.

I am not the only one drawing the line here. Stripe describes [blueprints](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2), where steps such as running linters and pushing changes are plain code that never calls a model. Spotify had [a model judging](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) its agents' changes and, [as InfoQ reported](https://www.infoq.com/news/2026/03/spotify-honk-rewrite/) from a later talk, removed it for being too rigid as models improved. My own loops are now written down in the file format of Warp's [Open Factory Spec](https://github.com/warpdotdev/open-factory-spec), a small part of it. The spec lets an agent choose the path; in mine, code picks the next step. It is new: the loops ran for the first time on my test repository on 23 December, and the first attempt failed.

## Newer models should mean less work for me

This is the part I had backwards for most of the year.

I used to put my effort into agents and skills: long instructions that taught a model how to do things it was not quite good enough to do alone. Then a better model would arrive, and many of those instructions became unnecessary, while some of the rest got in its way. I was rewriting my setup every time somebody else shipped an improvement.

Models keep getting more capable. So I stopped automating the thinking and started automating the flow. A fresh clone, a branch, a test run, a limit on attempts, a record of what happened: none of that goes out of date when a new model comes out.

Yesterday I had a good test of this. Six codebases moved from an open model on my own hardware to Claude Sonnet. It took one line in a settings file for each, and nothing in the factory was rewritten. When the next model is better, I change the line again and the whole factory gets better with it.

[![What a better model means. Built on prompts, the agents, skills, prompts, workarounds and hooks all need another look. Built on flow, one line changes from qwen4 to claude-sonnet and the factory does not.](/images/blog/ai/factory-new-model.svg)](/images/blog/ai/factory-new-model.svg)

If a new release makes you rewrite your factory, you have probably built a very elaborate prompt.

## Agents still have a place, just not in the core

None of this means that you should not build agents. I have plenty, and I will build more. I keep them somewhere else.

Mine live in Hermes. I have written about [running several of them on one model](https://sharmaprakash.com.np/homelab/four-hermes-instances-one-model/), each with its own job, from product work to a personal assistant. The line-up changes, and that is the point. They have names, habits, tools and opinions. They read messages, notice things, prepare plans and decide what is worth doing. That is work where personality and context help, and I change them all the time.

Sindri knows nothing about any of them. When one of them has a job for the factory, it files an issue, the same way a person would. When the factory has something to say, it leaves a note, and an agent carries it to me. That is the whole connection.

| | Hermes agents | Sindri |
|---|---|---|
| Good at | Deciding what is worth doing | Getting it done the same way every time |
| Made of | Prompts, skills and tools | Ordinary software and thirteen rules |
| Changes | Whenever I have a better idea | When a measured failure demands it |
| If it surprises me | Often useful | A bug |

Keeping them apart is what lets me experiment. I can break an agent on a Tuesday night and the factory does not notice.

## A factory that is not stuck on you

What I have now is fairly quiet. I decide what should be built and write it down properly, usually with the strongest model I can get helping me think. Then the factory takes it. The results so far, from a run of planned features on one product to live errors fixed on another, are in [how Sindri works](https://www.tokdio.com/blog/how-sindri-works/).

There is still one place where it waits for me. Last night a production error sat for about ten hours, because the setup needs a person to assign it and nobody had. Once I had assigned it, the answer took 13 minutes. So that step is the next one to go, and it is being built as I write this.

That wait now has an ending. Later the same day, errors from Leave Balance began to start by themselves, at most three a day, and a person still merges whatever comes out. The first one to go that way was a second sign-in error that had been waiting since just after midnight. Nobody assigned it. The run reproduced the failure on the old code, showed it was already fixed, and said so in under ten minutes.

[![One production error drawn to scale: about 10 hours waiting for me to assign it, then 13 minutes for the factory to answer it.](/images/blog/ai/factory-where-time-went.svg)](/images/blog/ai/factory-where-time-went.svg)

That is how the whole thing has moved. Find the place where it is stuck on you. Write the rule that stops you from covering for it. Put the rule in software. Then go and find the next one.

If you want to see what it does for a business, that is on the Tokdio site: [how Sindri works](https://www.tokdio.com/blog/how-sindri-works/), and what it does about [the bugs your customers find first](https://www.tokdio.com/blog/your-customers-find-the-bugs-first/), [security updates that wait for a quiet week](https://www.tokdio.com/blog/security-updates-that-do-not-wait/) and [a roadmap that is short of hands](https://www.tokdio.com/blog/your-roadmap-is-stuck-behind-your-team/).

You do not need my factory to start. Take the next job your agent fails, and do not finish it yourself.
