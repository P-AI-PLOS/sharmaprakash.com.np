---
title: "How We Built a Small Eval for AI Meeting Notes, and What It Gave Us"
date: "2026-12-25T13:00:00+05:45"
last_modified_at: "2026-12-25T13:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Eighteen invented meetings, 43 tasks and four models. How a small test found us good models for cents, made our own summaries better, and how you can build one in an afternoon."
tags: ["LLM evaluation", "promptfoo", "CRM", "meeting notes", "action items"]
cover: "/images/blog/ai/small-eval-for-ai-meeting-notes.png"
thumb: "/images/blog/ai/small-eval-for-ai-meeting-notes.png"
use_featured_image: true
series: choosing-a-crm-model
seriesOrder: 2
draft: false
---

Claude Haiku 5.5 read 18 meetings, found all 43 tasks in them, wrote 18 summaries, and the whole thing costs about three cents at list price.

I know it found all 43 because we wrote the meetings ourselves, with the answers next to them. That is all an eval is. [RecapCRM](https://recapcrm.com/), my product, turns meetings into summaries and tasks, and I wanted to pick its models by looking at results. I set the budget and chose the models, and AI agents built the test and ran it.

## What we got from it

Good models are cheap for this job. All four we tried found at least 42 of the 43 tasks, and got at least 40 due dates right. DeepSeek got every one. The whole set cost 55 cents on Sonnet and under half a cent on DeepSeek.

| Model | Right owner | Cost |
| --- | ---: | ---: |
| Claude Sonnet 5.6 | 41 of 43 | $0.551 |
| Claude Haiku 5.5 | 37 of 43 | $0.032 |
| GLM 5.3 Flash | 36 of 42 | $0.016 |
| DeepSeek V4.1 Flash | 38 of 43 | $0.004 |

Cost is the list price for all 18 meetings, tasks and summaries together. Sonnet ran with medium thinking, Haiku and GLM with low, and DeepSeek with thinking off.

We also found a much faster setting for DeepSeek. With low thinking, a typical answer took 154 seconds. With thinking off it took 28, found the same number of tasks and owners, and wrote all 18 summaries, where low thinking came back empty on two. One switch, better in every way that mattered here.

Then our own summaries got better. In early runs, some summaries from GLM and DeepSeek contained notes like "[pending, due ...]". Our app was handing them its internal labels, and they copied what they were given. We changed it to pass tasks in plain words, and in the final run no summary contained a label. The test showed us a fault in our own code, and that was a cheap way to find it.

And we know what to build next. Sonnet was best at naming owners. Where the others slipped, the transcript nearly always had the wrong name on the line. We had done that on purpose, because real transcripts do it. In one meeting Arlo makes a promise, but the line carries his mother's name, and every model gave her the task. So the best way to get owners right is to get speaker names right, and to make an owner easy to change.

We went looking for a model and came back with something to build as well.

## How we built it

We started with the meetings. Ours come from six made-up businesses: an estate agent, an accounting firm, an office furniture company and so on. They double as the example workspaces in the product, so the work paid for itself twice. Inventing them also means no customer's words go to a model we are only trying out.

Next to each meeting we wrote the answers: the tasks, who owns each one, and when it is due. Decide before you see any output, or you will talk yourself into agreeing with it.

The test calls the same code and prompts the product does. That is how we caught our own labels.

Plain code does the marking. Is the task there? Is the owner right? Is the date right? Was every number in the summary said in the meeting? No AI judge, so the same answer always gets the same mark, and marking is free.

Every answer is saved. When we improved a check, we marked the saved answers again and paid nothing. Our check once counted "Bertie" as wrong for "Bertie Groves". One fix, one free re-run, and Sonnet went from 38 owners to 41.

Go slowly at first. Some free models looked dead on our first try. I noticed why: the account allowed two requests at once and we were sending six. One at a time they answered, only too slowly for us. Check the limits, start with a handful of meetings, and set a spending cap before you press go.

## Build yours this afternoon

We used [promptfoo](https://www.promptfoo.dev/docs/intro/), which is free and shows every answer side by side. Save this as `promptfooconfig.yaml`:

```yaml
prompts:
  - |
    List the action items in this meeting as a JSON array of
    {"task": "...", "owner": "name or null", "due": "YYYY-MM-DD or null"}.
    The meeting was on 2026-12-16.
    {{transcript}}

providers:
  - anthropic:messages:claude-haiku-5-5
  - anthropic:messages:claude-sonnet-5-6

defaultTest:
  options:
    transform: output.replace(/```(json)?/g, '')

tests:
  - vars:
      transcript: |
        Winifred: I will send you the draft return by December 25.
        Hollis: Thank you.
    assert:
      - type: is-json
      - type: javascript
        value: >
          JSON.parse(output).some(a => /return/i.test(a.task)
          && /Winifred/.test(a.owner) && a.due === '2026-12-25')
```

Set your API key, run `npx promptfoo@latest eval`, then `npx promptfoo@latest view`. Runs are billed to your key.

Now add nine more meetings, and make them a little mean. Put one promise under the wrong name. Say one date as "next Friday". Let somebody say "somebody should" and nobody answer.

## Where to borrow the hard parts

You don't have to invent everything. These can make a small test like ours much better:

- [OSynth](https://github.com/otter-ai/osynth) from Otter.ai has 570 hours of invented meetings, with the transcripts, emails and projects around them. The data is CC BY 4.0. Good for the long, messy meetings ours don't have.
- [CRM-Agent-Bench](https://github.com/salesforce-misc/crm-agent-bench) from Salesforce is Apache 2.0. Its best idea is to check the record afterwards as well as the reply.
- [AA-InboxBench](https://artificialanalysis.ai/articles/aa-inboxbench) asks three times and counts it only if all three are right.

## How far to trust ours

Far enough to make a shortlist. The meetings are short, each model was asked once, and we improved the checks and a few of the answers along the way, so a gap of one or two tasks means nothing. Models also list tasks we didn't write down. Haiku and GLM kept to our list in 17 of 18 meetings, DeepSeek in 15 and Sonnet in 14, and some of the extras were fair. We also counted one arguable case against every model. Code can't tell you whether a summary reads well either. For that, read ten of them.

Prices are per million tokens, in and out: $2 and $10 for Sonnet and $0.10 and $0.50 for Haiku ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)), $0.1485 and $0.495 for GLM and $0.03 and $0.12 for DeepSeek ([Tarka](https://tarkahq.com/pricing/)). All read on 25 December 2026. Other hosts charge more: Artificial Analysis lists DeepSeek at [$0.30 and $1.20](https://artificialanalysis.ai/models/deepseek-v4-1-flash). The seconds describe our setup too, not only the model.

Thanks to [Tarka](https://tarkahq.com/), whose [Unlimited plan](https://tarkahq.com/unlimited/) covered the DeepSeek runs. It is a flat monthly price with no token cap, under a fair use policy, and that makes it much easier to say "run it again".

## The open models, for reference

GLM 5.3 Flash and DeepSeek V4.1 Flash are open-weights models. This is where they stand on general ability in the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) v5.1.1, measured on hosted endpoints at Max reasoning: [DeepSeek](https://artificialanalysis.ai/models/deepseek-v4-1-flash) 40 for the December release and 31 for the October one, [GLM](https://artificialanalysis.ai/models/glm-5-3-flash) 26. We don't know which DeepSeek release we called.

[![Artificial Analysis Intelligence Index v5.1.1, read 25 December 2026: Claude Opus 5.6 Max 65, Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Sonnet 5.6 Max 59, GPT-6.2 Sol Max 54, DeepSeek V4.1 Flash 1214 Max 40, Claude Haiku 5.5 Max 34, DeepSeek V4.1 Flash 1017 Max 31, GLM-5.3-Flash Max 26.](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)

And among [open models](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence), with total and active parameters:

[![Open-weights models on Intelligence Index v5.1.1, read 25 December 2026, with total and active parameters: Kimi K3.1 Pro Max 43 (2.8T / 104B), DeepSeek V4.1 Flash 1214 Max 40 (552B / 16B), GLM-5.4 Max 37 (754B / 40B), Mistral 5 Flash Max 37 (422B / 24B), Amazon Ergo 35 (1.1T / 55B), Tencent Hy4 32 (774B / 50.2B), Muse Glimmer 1.5 Xhigh 31 (30B), Inkling 2 Small 28 (594B / 17B), GLM-5.3-Flash Max 26 (320B / 18B, from its model page), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B / 23B), Nemotron 3.5 Super VL 13 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)

AI agents helped me write this post.
