---
title: "Four Models, 18 Invented Meetings: Wrong Names Made Wrong Owners"
date: "2026-12-25T13:00:00+05:45"
last_modified_at: "2026-12-25T13:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "A small test of four models in five settings on invented meetings. They found almost every action. The trouble was who owned it, and much of that began in the transcript."
tags: ["LLM evaluation", "promptfoo", "CRM", "meeting notes", "action items"]
series: choosing-a-crm-model
seriesOrder: 2
cover: "/images/blog/ai/four-models-18-invented-meetings.png"
thumb: "/images/blog/ai/four-models-18-invented-meetings.png"
use_featured_image: true
draft: true
---

[RecapCRM](https://recapcrm.com/) is my product, and one of its jobs is to turn a meeting into a summary and a list of tasks with owners and dates. To choose a model for that job, we tested four on meetings where the right answers were written down in advance. AI agents ran the test and helped me write this.

## The test

There are 18 short meetings, all invented, from six made-up businesses, with 43 actions we expected a model to find. Each model got each meeting once, in two requests: find the actions, then write the summary. Both went through the app's own code and prompts. Plain code did the marking, not another model.

Five settings were tested:

- **Sonnet:** `claude-sonnet-5-6`, medium thinking
- **Haiku:** `claude-haiku-5-5`, low thinking
- **GLM:** `glm-5.3-flash`, low thinking
- **DeepSeek off:** `deepseek-v4.1-flash`, thinking off
- **DeepSeek low:** `deepseek-v4.1-flash`, low thinking

## What they scored

All numbers are from one run on 25 December 2026. Every setting found all 43 expected actions except GLM, which found 42. "Owner" and "Due" count how many of the found actions had the right person and date.

| Setting | Owner | Due |
| --- | ---: | ---: |
| Sonnet | 41/43 | 42/43 |
| Haiku | 37/43 | 41/43 |
| GLM | 36/42 | 40/42 |
| DeepSeek off | 38/43 | 43/43 |
| DeepSeek low | 38/43 | 42/43 |

The summaries also had five plain checks: not empty, every number heard in the meeting or among its facts, no blanks left to fill in, no internal notes copied, and written in English. Every setting but DeepSeek low passed all five on all 18 meetings. DeepSeek low is covered below.

I am not naming a winner. These meetings are short and too easy to separate four of the settings well, and each model was asked only once, so a gap of one or two actions may be chance. Sonnet's lead on owners is larger than that, but it rests on a handful of deliberately awkward lines, shown below. And no check judges how well a summary reads.

## Wrong names made wrong owners

Some transcripts carry the wrong speaker label, or no real name, on purpose. Transcription tools do this. Apart from one case, every wrong owner in this run came from those lines.

- **A son under his mother's name.** Arlo promised a list of farm shops, but the transcript said Rosalind, his mother. All five gave her the task.
- **A delivery address.** Sarah's promise sat under Daniel's name. Everyone but Sonnet gave it to Daniel.
- **A list of bad weather cases.** Zuri's words sat under Tom's name. Everyone but Sonnet gave it to Tom.
- **"Speaker 3".** Bertie, the bar manager, was never labelled by name. Sonnet named Bertie; the others answered "Speaker 3".
- **"Phone guest".** Only GLM failed to work out that this was Joel.
- **A lender's document.** Nadia's promise sat under Callum's name. Only Haiku gave it to Callum.

This is the most useful result for me. When the name on a line was wrong, the model usually repeated it, confidently. Show who a task was assigned to, and make it easy to change.

The one exception is arguable. Someone says "somebody should check whether the flat can be ready", and Cordelia answers "Let us find out and tell you". We expected no owner. All five named Cordelia. A reasonable person could too, but it still counts against them.

## Extra actions, cost and time

"Clean" is meetings, out of 18, where the model listed nothing beyond our list. "Cost" is list price for all 36 answers, worked out by our own tool.

| Setting | Clean | Cost |
| --- | ---: | ---: |
| Sonnet | 14/18 | $0.5508 |
| Haiku | 17/18 | $0.0316 |
| GLM | 17/18 | $0.0160 |
| DeepSeek off | 15/18 | $0.0038 |
| DeepSeek low | 9/18 | $0.0202 |

**Extra does not mean wrong.** It means not on our list. Several extras are fair readings, such as "choose the three pilot shops". The column measures agreement with our list.

**The prices are not all the same kind.** Per million input and output tokens, we used $2 and $10 for Sonnet and $0.10 and $0.50 for Haiku ([Anthropic's price list](https://platform.claude.com/docs/en/about-claude/pricing), read 25 December 2026). For GLM and DeepSeek we used the pay-as-you-go prices of [Tarka](https://tarkahq.com/), the service we called them through: $0.1485 and $0.495 for GLM, $0.03 and $0.12 for DeepSeek ([Tarka's price list](https://tarkahq.com/pricing/), read 25 December 2026). Its DeepSeek price is far below the [$0.30 and $1.20 Artificial Analysis lists](https://artificialanalysis.ai/models/deepseek-v4-1-flash), so your bill may differ a lot.

**Credit where it is due.** Both DeepSeek settings ran on a [Tarka Unlimited](https://tarkahq.com/unlimited/) seat. It covers DeepSeek V4.1 Flash for a flat monthly price, $10 in the United States and रु 1,499 in Nepal when I read the page on 25 December 2026. There is no monthly token cap, though a fair use policy applies, and a seat gets five requests at once, or up to 20 when there is room. That let us repeat DeepSeek runs without counting tokens. The table still shows the pay-as-you-go price, so the settings can be compared.

**Time describes our setup.** The models ran through different services with different numbers of requests at once. Do not read these seconds per answer as the speed of the models alone.

| Setting | Middle | Slowest |
| --- | ---: | ---: |
| Sonnet | 7.1 | 12.2 |
| Haiku | 5.9 | 8.8 |
| GLM | 3.6 | 11.8 |
| DeepSeek off | 27.5 | 53.1 |
| DeepSeek low | 153.8 | 475.7 |

## Thinking made DeepSeek worse here

With low thinking, DeepSeek used all 16,000 output tokens we allowed and returned nothing for 2 of 18 summaries. An empty summary also fails the other four summary checks, so its 16 of 18 on each of them is one fault counted five times. We do not know why it ran out.

It was also much slower, listed more extra actions (9 clean meetings against 15) and found the same number of actions and owners. That is one test, these prompts and one run. It does not show that thinking hurts in general.

## Several faults were ours

**Labels in summaries.** Our app handed tasks to the summary step with internal notes such as "[pending, due ...]", and DeepSeek and GLM copied them into summaries in trial runs. We changed the wording and added a line to the prompt. In the final run none did. Sonnet and Haiku never saw the old wording.

**First names.** Our check marked "Bertie" wrong for "Bertie Groves", and did the same to other first names. Fixing it moved Sonnet's owner score from 38 to 41 and DeepSeek's from 37 to 38. Haiku and GLM did not change.

**The test moved.** Between trial runs we also made several checks fairer, gave some promises a clear date and told the marker to ignore some extra actions we judged fair. We did that after seeing answers, so treat the final scores as scores on a test we had already tuned.

## Where the open-weights models stand

For general capability, not meeting notes, here is the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) v5.1.1, read 25 December 2026. Its scores are from hosted endpoints at Max reasoning for [DeepSeek](https://artificialanalysis.ai/models/deepseek-v4-1-flash) and [GLM](https://artificialanalysis.ai/models/glm-5-3-flash), not at our settings. It lists more than one DeepSeek V4.1 Flash release, and we don't know which one we called.

[![Artificial Analysis Intelligence Index v5.1.1, read 25 December 2026: Claude Opus 5.6 Max 65, Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Sonnet 5.6 Max 59, GPT-6.2 Sol Max 54, DeepSeek V4.1 Flash 1214 Max 40, Claude Haiku 5.5 Max 34, DeepSeek V4.1 Flash 1017 Max 31, GLM-5.3-Flash Max 26.](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)

The [open-weights leaderboard](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence) puts the 14 December DeepSeek release second, with 552 billion total and 16 billion active parameters. GLM has 320 billion and 18 billion, and isn't among the models that page shows by default.

[![Open-weights models on Intelligence Index v5.1.1, read 25 December 2026, with total and active parameters: Kimi K3.1 Pro Max 43 (2.8T / 104B), DeepSeek V4.1 Flash 1214 Max 40 (552B / 16B), GLM-5.4 Max 37 (754B / 40B), Mistral 5 Flash Max 37 (422B / 24B), Amazon Ergo 35 (1.1T / 55B), Tencent Hy4 32 (774B / 50.2B), Muse Glimmer 1.5 Xhigh 31 (30B), Inkling 2 Small 28 (594B / 17B), GLM-5.3-Flash Max 26 (320B / 18B, from its model page), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B / 23B), Nemotron 3.5 Super VL 13 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)

## Make a small one yourself

We used [promptfoo](https://www.promptfoo.dev/docs/intro/), version 0.128.0. You need no harness like ours to start. Save this as `promptfooconfig.yaml`:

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

Set your provider's API key, then run `npx promptfoo@latest eval` and `npx promptfoo@latest view`. Each run is billed to your key.

Then make it hard. Write ten meetings from your own work, using invented names. Put one promise under the wrong speaker. Add a "somebody should" with no owner. Say one date as "next Friday". Decide the answers before you run anything, read the failures, and ask each model more than once.
