---
title: "Choosing an AI Model for Your CRM: The Benchmarks Worth Using"
date: "2026-12-25T12:00:00+05:45"
last_modified_at: "2026-12-25T12:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Six recent benchmarks, matched to the jobs a CRM does: updating records, answering email, naming speakers, writing summaries and filling in fields. Plus how to get from a ranking to a choice."
tags: ["LLM evaluation", "benchmarks", "CRM", "AI agents", "meeting notes"]
cover: "/images/blog/ai/ai-benchmarks-for-choosing-a-crm-model.png"
thumb: "/images/blog/ai/ai-benchmarks-for-choosing-a-crm-model.png"
use_featured_image: true
series: choosing-a-crm-model
seriesOrder: 1
draft: false
---

On the newest CRM benchmark, one model finished 82.7% of the work for $191. Another finished 80.7% for $4.77.

That is the kind of number I want when I pick a model for [RecapCRM](https://recapcrm.com/), my own product. It comes from a test of CRM work, and it has a price next to it. Several more like it came out this autumn, and you can read them all for free.

Here are the ones worth your time, by the job you need done.

## Start with the job

"Best model" means little for a CRM, because a CRM does several jobs and different models lead them.

- Change records and follow a process: CRM-Agent-Bench, for strict success
- Handle email and follow-ups: AA-InboxBench, for pass^3
- Know who said what on a call: AA Diarization Index, for WDER
- Write meeting notes and tasks: VoicePing's comparison, for overall quality
- Stick to the source: Vectara's leaderboard, for hallucination rate
- Fill in CRM fields: Structured Output Benchmark, for value accuracy

Pick the one that matters most to your customers and begin there. The odd names are explained below.

## For an assistant that changes records

[CRM-Agent-Bench](https://crm-agent-bench.github.io/) came out of Salesforce in October. It has 555 tasks in nine business areas, such as sales, payments and customer support. A task counts only if everything it checks is right: what the assistant said, what it did, and what the record looks like afterwards. That is strict success, and it is the right thing to measure. A polite reply about a refund that never happened scores zero.

| Model | Success | Total cost |
| --- | ---: | ---: |
| Gemini 3.8 Flash | 83.60% | $16.12 |
| Claude Opus 5 | 82.70% | $191.00 |
| GPT-5.6 Terra | 81.62% | $51.59 |
| Claude Sonnet 5 | 81.26% | $72.41 |
| GPT-5.6 Luna | 80.72% | $4.77 |
| GPT-5.4 Nano | 79.10% | $5.86 |

Total cost is for all 555 tasks. These are selected rows from the [paper](https://arxiv.org/abs/2610.32004). The top eight models sit within three points of each other, so price can decide. GPT-5.6 Luna works out at under a cent a task, Claude Opus 5 at about 34 cents.

Two notes on the prices. They are estimates from September list prices, and Gemini's was an introductory price that runs to the end of December. Newer Claude models, such as Sonnet 5.6 and Haiku 5.5, came too late to be in the table.

If you sell to support teams, check that column too. Customer support was the hardest area, with an average of 56.35% across the models.

## For email and follow-ups

[AA-InboxBench](https://artificialanalysis.ai/articles/aa-inboxbench) is four days old. Artificial Analysis gives a model ten simulated minutes as the assistant of a busy person. Messages arrive by email, chat, text and voicemail. The model has to decide what is urgent, ask before sending anything sensitive, and spot the scams.

Its headline number is pass^3: the share of scenarios the model gets right in all three tries. That is a good standard to borrow. For anything that sends a message in your customer's name, once is not enough.

GPT-6.3 Astra at Max effort leads with 60.0%, then Claude Opus 5.6 at Max with 53.3%. On a smaller budget, GPT-6.1 Terra at Medium passes 20.0% for $0.19 a scenario. So let the assistant draft, and let a person press send.

## For calls, start with the speakers

Every task from a meeting has an owner, and the owner comes from the speaker's name in the transcript. Get the name right and the rest gets easier.

The [Artificial Analysis Diarization Index](https://artificialanalysis.ai/articles/artificial-analysis-diarization-index), launched on 10 December, ranks speech-to-text services on exactly this. Its number is WDER: the share of words given to the wrong speaker, or to nobody. Lower is better.

NVIDIA's Nemotron 3.5 Transcribe leads at 3.6%, then Mistral's Voxtral Small Transcribe 3 at 7.6% and AssemblyAI-STT-3.7 at 8.0%. Two-person calls are in good shape: no service there is above 8.2%. Several people around one microphone is much harder, and every service was above 16% on those meetings. If your customers meet in rooms, ask them to use one microphone each, or let them correct names.

## For meeting notes and tasks

The closest match is [VoicePing's comparison](https://voiceping.net/en/blog/research-meeting-summary-model-benchmark-2026/) of 15 models, updated in September. It gives 45% of the score to action items, because a wrong task or owner does real damage.

Gemma 4 12B, a small open model, scored 82.92. GPT-5.6 Luna scored 81.89, and Gemma 4 26B scored 80.84 with a typical answer in 4.45 seconds. The authors say gaps under three points don't separate models, so read these as three good candidates.

VoicePing sells a meeting product, and the marking was done by an AI judge that wasn't checked against people. Use it for ideas on whom to try.

For summaries that must not invent anything, add [Vectara's leaderboard](https://github.com/vectara/hallucination-leaderboard), last updated on 30 November. Models summarise articles, and it counts how often they claim something the article doesn't say. GPT-5.4 Nano is at 3.1%, DeepSeek V4.1 Flash at 4.2% and Gemma 4 26B at 5.2%.

## For filling in fields

Lead, budget, close date, next step. The [Structured Output Benchmark](https://arxiv.org/abs/2604.25359) from April separates two things people mix up: whether the output has the right shape, and whether the values are correct.

Shape is close to solved. The number to look at is value accuracy, where the best models reach 83.0% on text. On long meeting transcripts the best was 23.7%, so ask for a few fields at a time, and show the sentence each value came from. The models in it are from the spring, so use the metric more than the ranking.

## Then check general ability

A model can be good at one narrow thing and weak at everything around it. The [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) works well as a floor. This is version 5.1.1, measured on hosted endpoints at the reasoning setting shown.

[![Artificial Analysis Intelligence Index v5.1.1, read 25 December 2026: Claude Opus 5.6 Max 65, Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Sonnet 5.6 Max 59, GPT-6.2 Sol Max 54, DeepSeek V4.1 Flash 1214 Max 40, Claude Haiku 5.5 Max 34, DeepSeek V4.1 Flash 1017 Max 31, GLM-5.3-Flash Max 26.](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)

If you want a model you can host yourself, this is the [open-weights view](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence), with total and active parameters. [DeepSeek V4.1 Flash](https://artificialanalysis.ai/models/deepseek-v4-1-flash) scores 40 at Max in its December release. The Gemma 4 models above have [pages](https://artificialanalysis.ai/models/gemma-4-26b-a4b) but no score on this version yet.

[![Open-weights models on Intelligence Index v5.1.1, read 25 December 2026, with total and active parameters: Kimi K3.1 Pro Max 43 (2.8T / 104B), DeepSeek V4.1 Flash 1214 Max 40 (552B / 16B), GLM-5.4 Max 37 (754B / 40B), Mistral 5 Flash Max 37 (422B / 24B), Amazon Ergo 35 (1.1T / 55B), Tencent Hy4 32 (774B / 50.2B), Muse Glimmer 1.5 Xhigh 31 (30B), Inkling 2 Small 28 (594B / 17B), GLM-5.3-Flash Max 26 (320B / 18B, from its model page), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B / 23B), Nemotron 3.5 Super VL 13 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)

## From a ranking to a choice

1. Pick one job. The one your customers would notice first.
2. Keep everyone near the top. Treat models within about three points as equal.
3. Take the cheapest of those, counted per finished task.
4. Raise the bar when it acts. If it sends or changes something, look for a score over repeated tries.
5. Try two or three on your own meetings. Ten are enough to start.

On these numbers, a sensible first list for an assistant that updates records is GPT-5.6 Luna and Gemini 3.8 Flash. For meeting notes, add Gemma 4 26B and DeepSeek V4.1 Flash.

Step five is smaller than it sounds. We did it with 18 meetings, and that is the next part.

AI agents helped with the research and the writing. Every number was read from its source on 25 December 2026.
