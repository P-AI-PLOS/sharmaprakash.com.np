---
title: "My Software Factory Had a Help Screen Nobody Could Read"
date: "2027-01-01T18:25:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Sindri turns a described change into a finished pull request. Its help screen was a wall of grey text. Here are the three tries it took to fix, what shipped, and why I care about the difference."
tags: ["sindri", "software factory", "CLI design", "developer experience", "AI agents"]
cover: "/images/blog/ai/sindri-help-screen.png"
thumb: "/images/blog/ai/sindri-help-screen.png"
use_featured_image: true
draft: false
---

I am building a software factory called Sindri. You tell it what needs to change in your software, it does the work on a fresh copy of the code, your tests check it, and you get a finished change to approve. Nobody sits beside it while it runs.

It is for the jobs that sit in your backlog for months: the bug a customer reported, the security update nobody has a quiet week for, the feature stuck behind the rest of the roadmap. I had worked hard on whether it finishes those jobs, and hardly at all on whether a person can read it. Here is its help screen through three attempts, and the one that shipped.

## Before: everything, all at once

This is what you got for typing `sindri`.

[![The first help screen: plain white text in two columns. Long descriptions run off the right edge and restart at the left margin, so commands and explanations blur into one block.](/images/blog/ai/sindri-help-1-plain.png)](/images/blog/ai/sindri-help-1-plain.png)

Every fact is in there. Good luck finding one.

It was a two-column table that ignored how wide your window was. Long descriptions ran off the right edge and came back on the left, in the middle of a word. "estate" became "esta" and "te". There are 75 entries, and the longest line was 722 characters.

I never noticed, because I knew where everything was. Someone opening it for the first time would not.

## Halfway: room to breathe

The first fix was layout. Each command got its own line, with its description underneath, broken between words instead of through them.

[![The second help screen: a title line reading sindri, a message in, a pull request out. Each command is bold with a small arrow, and its description sits below it in grey.](/images/blog/ai/sindri-help-2-blocks.png)](/images/blog/ai/sindri-help-2-blocks.png)

This is much better. You can tell a command from its explanation at a glance, and the top line says what the thing is for: a message in, a pull request out.

It is still one long list, though. If you want to know how to check that your setup is healthy, you read until you trip over it.

## Third try: grouped by what you came to do

The third version sorts the commands into groups.

[![The third help screen: a heading Signals and Runs with a rocket and a count of 17. Command names are cyan, options green, the values you fill in purple, and descriptions grey, with a blank line between commands.](/images/blog/ai/sindri-help-3-grouped.png)](/images/blog/ai/sindri-help-3-grouped.png)

The picture shows the first group. There are seven. The counts here are lines on the screen, since some commands have more than one. (A signal is a request for a change, and a run is the factory working on it.)

| Group | Lines |
|---|---|
| 🚀 Signals and runs | 17 |
| 🩺 Setup and health | 13 |
| 🖥 Hosts and capacity | 14 |
| 🤖 The factory's loops | 12 |
| ⚖ Judging and replay | 14 |
| 🔍 Audit and packages | 3 |
| 📖 Reference and internal | 2 |

Each colour means one thing: cyan for the command, green for an option, purple for the parts you fill in yourself. The explanations are grey, so you can skip them until you need one.

It was cheerful, and it was still very long. Sorting 75 lines does not make them fewer.

## What shipped: a front page

So `sindri help` no longer tries to show everything. It shows seven commands to get started, then the seven groups with their names, and tells you how to ask for more.

[![The help screen that shipped: a quick start list of seven commands, then seven groups, each with its command count and command names, then a short list of ways to see more.](/images/blog/ai/sindri-help-4-overview.png)](/images/blog/ai/sindri-help-4-overview.png)

Ask for `sindri help signal` and you get that one command with its options and an example. `sindri help --all` still lists every command, for the day you want the whole thing.

The colour does less now, and the emoji did not survive. I liked them. The page reads better without them.

One thing did not change through all of this. Colour only appears when a person is looking at a terminal. If another program is reading the output, or you have set `NO_COLOR`, it gets plain text.

All of these are from my own machine, on the same afternoon.

## Why a factory needs to be readable

The point of Sindri is that you do not have to watch it. So on the day you do look, say because a change you were waiting for has not arrived, you need to find the right command quickly. If you cannot, you stop trusting it and go back to doing the work yourself.

## Want it working on your software?

It is already doing real work for me. When [I wrote about its rules on 23 December](https://sharmaprakash.com.np/ai/how-i-ended-up-with-a-software-factory/), it had put more than 260 merged changes into 14 of our own codebases.

You decide what should be done and you approve what ships.

It is not open to everyone yet. If that sounds like your backlog, [join the Sindri waiting list on Tokdio](https://www.tokdio.com/sindri/?from=sharmaprakash.com.np&page=sindri-help-screen).
