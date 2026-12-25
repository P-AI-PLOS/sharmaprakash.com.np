---
title: "Choosing an AI Model for Your CRM: The Benchmarks Worth Using"
date: "2026-12-25T12:00:00+05:45"
last_modified_at: "2026-12-25T14:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Which recent benchmark to use for each CRM job, from updating records and email to transcription, voices and booking over the phone, with frontier and open-weights models side by side."
tags: ["LLM evaluation", "benchmarks", "CRM", "voice agents", "speech to text", "open weights"]
cover: "/images/blog/ai/ai-benchmarks-for-choosing-a-crm-model.png"
thumb: "/images/blog/ai/ai-benchmarks-for-choosing-a-crm-model.png"
use_featured_image: true
series: choosing-a-crm-model
seriesOrder: 1
draft: false
---

On the newest CRM benchmark, one model finished 82.7% of the work for $191. Another finished 80.7% for $4.77.

That is the kind of number I want when I pick a model for [RecapCRM](https://recapcrm.com/), my own product. It comes from a test of CRM work, and it has a price next to it. Several more like it came out this autumn, and you can read them all for free.

"Best model" means little for a CRM, because a CRM does many jobs and different models lead them. So this goes job by job. Each table puts the big labs next to the best open-weights models in that test, marked "open". Those you can run yourself.

- In the office: updating records, email, calendar
- On the phone: speaker names, transcription, voices, whole calls, bookings
- After the call: meeting notes, staying with the facts, filling in fields

Pick the job that matters most to your customers and start there.

## Updating records

[CRM-Agent-Bench](https://crm-agent-bench.github.io/) came out of Salesforce in October. It has 555 tasks in nine business areas, such as sales, payments and customer support. A task counts only if everything it checks is right: what the assistant said, what it did, and what the record looks like afterwards. A polite reply about a refund that never happened scores zero.

| Model | Success | Total cost |
| --- | ---: | ---: |
| Gemini 3.8 Flash | 83.60% | $16.12 |
| Claude Opus 5 | 82.70% | $191.00 |
| GPT-5.6 Terra | 81.62% | $51.59 |
| GPT-5.6 Luna | 80.72% | $4.77 |
| Inkling Small (open) | 79.64% | self-hosted |
| Muse Glimmer 30B (open) | 78.74% | self-hosted |

Total cost is for all 555 tasks. These are selected rows from the [paper](https://arxiv.org/abs/2610.32004). The top eight models sit within three points of each other, so price can decide. GPT-5.6 Luna works out at under a cent a task, Claude Opus 5 at about 34 cents. The best open models are only four or five points behind the leader.

The prices are estimates from September list prices, and Gemini's was an introductory price that runs to the end of December. Newer Claude models came too late to be in the table.

## Email and follow-ups

[AA-InboxBench](https://artificialanalysis.ai/evaluations/aa-inboxbench) is four days old. Artificial Analysis gives a model ten simulated minutes as the assistant of a busy person. Messages arrive by email, chat, text and voicemail. The model has to decide what is urgent, ask before sending anything sensitive, and spot the scams.

"All three" is the share of scenarios the model got right in all three tries. "Average" is its mean score over every run.

| Model | All three | Average |
| --- | ---: | ---: |
| GPT-6.3 Astra | 60.0% | 92.8% |
| Claude Opus 5.6 | 53.3% | 86.4% |
| Gemini 4 Neon | 40.0% | 77.8% |
| Claude Sonnet 5.6 | 33.3% | 83.7% |
| Kimi K3.1 Pro (open) | 6.7% | 60.3% |
| Mistral 5 Flash (open) | 6.7% | 59.3% |

These are results at the highest reasoning setting tested. This is where paying for a frontier model still buys something. Let the assistant draft, and let a person press send.

## Calendar and scheduling

[AA-CalendarBench](https://artificialanalysis.ai/evaluations/aa-calendarbench) gives the model one working day full of clashes. It has to find the facts, move the meetings and write the emails. The score is the share of days it got right five times out of five.

| Model | All five |
| --- | ---: |
| Claude Sonnet 5.5 | 84.6% |
| GPT-6.2 Astra | 84.6% |
| GPT-6.2 Sol | 76.9% |
| Gemini 4 Hydrogen | 76.9% |
| Kimi K3.1 Pro (open) | 46.2% |
| DeepSeek V4.1 Flash (open) | 23.1% |

Again at the highest settings, and with DeepSeek's October release. Scheduling is in better shape than email, and it is a good first thing to hand over.

## Who said what

Every task from a call has an owner, and the owner comes from the speaker's name in the transcript. Get the name right and the rest gets easier.

The [Artificial Analysis Diarization Index](https://artificialanalysis.ai/articles/artificial-analysis-diarization-index), launched on 10 December, measures this. Its number, WDER, is the share of words given to the wrong speaker or to nobody. Lower is better.

| Service | Wrong speaker |
| --- | ---: |
| Nemotron 3.5 Transcribe (open) | 3.6% |
| Qwen-Audio-3.1-ASR | 4.7% |
| AssemblyAI-STT-3.7 | 8.0% |
| Muse Voice Transcribe | 8.6% |
| ElevenLabs Scribe v3 | 10.4% |
| GPT-4o Transcribe Diarize | 10.5% |
| Gemini 3.5 Transcribe | 14.6% |

These are from the [live board](https://artificialanalysis.ai/speech-to-text), which has moved a little since the launch.

An open model leads. Two-person calls are in good shape: no service at launch was above 8.2%. Several people around one microphone is much harder: every service in the launch results got more than 16% of the words wrong there. If your customers meet in rooms, let them correct names.

## Speech to text

For the words themselves, use the [AA-WER Index](https://artificialanalysis.ai/speech-to-text). It is the share of words transcribed wrongly over about eight hours of audio, and lower is better.

| Model | Words wrong |
| --- | ---: |
| Seed ASR 2.5 | 1.6% |
| ElevenLabs Scribe v3 | 1.9% |
| MAI-Transcribe-2.5 | 1.9% |
| SOV-Transcribe-1 (open) | 2.2% |
| Voxtral Small (open) | 2.7% |
| Nemotron 3.5 Transcribe (open) | 2.8% |
| Whisper Large v3 (open) | 3.9% |

Nemotron 3.5 Transcribe is on both lists. It is close to the best on words and first on speakers, which makes it a strong pick for sales calls. This isn't a phone-line test, so try a few of your own recordings, with your customers' accents and product names.

## Text to speech

A voice is a matter of taste, so the [Speech Arena](https://artificialanalysis.ai/text-to-speech/leaderboard) lets people listen to two and choose. The result is an Elo score, as in chess. The price is per million characters.

| Voice model | Elo | Price |
| --- | ---: | ---: |
| Qwen-Audio-3.1-TTS-Plus | 1360 | $19.31 |
| Voxtral 3.1 TTS | 1348 | $13.00 |
| Eleven v4 Turbo | 1344 | $40.00 |
| Gemini 3.8 Flash TTS | 1288 | $16.49 |
| Fish Audio Drama 3 (open) | 1281 | $15.00 |
| Breeze TTS 2 (open) | 1234 | $34.00 |
| Kokoro 82M (open) | 1060 | $0.65 |

The top few are a tie. For reminders and simple confirmations, tiny Kokoro costs almost nothing. "Open weights" doesn't always include commercial use, so read the licence first.

## Whole phone calls

This is the one to watch. In [τ-Voice 2.0](https://artificialanalysis.ai/speech-to-speech), a simulated caller rings the model with an airline, retail or telecom problem. The model has to talk, use the tools, follow the policy and solve it. The score is the share of calls it solved.

| Voice agent | Solved | Per hour |
| --- | ---: | ---: |
| GPT-Live-1.2 | 89.1% | $7.50 |
| Phonic 1.1 | 87.1% | $4.20 |
| Gemini Live 1 | 86.9% | $3.59 |
| Muse Realtime Voice | 83.8% | $1.41 |
| Realtime1-Mini (open) | 80.7% | $1.20 |
| Qwen Audio 3.1 Realtime Flash | 76.0% | $0.49 |

The price is for an hour of caller audio, which Artificial Analysis measures on a different test, so use it to compare and not to budget. A year ago this didn't work: OpenAI's August 2025 voice model solves 28.4% of the same calls. Now an open model from Fish Audio solves four in five.

## Booking from a call

A customer rings, wants Thursday, changes their mind, and spells their name. [AudioAgentBench](https://arxiv.org/abs/2612.04598), published on 2 December, has a test for this at a dental office. Two patients have nearly the same name, and the caller changes a phone number and then changes it back.

| Voice agent | Booking score |
| --- | ---: |
| Ultravox v0.7 (open) | 86% |
| Grok Realtime | 78% |
| GPT Realtime | 77% |
| Gemini 2.5 Flash Live | 76% |
| Gemini 3.1 Flash Live | 66% |

An open model wins this one too. The score covers the whole conversation. Looking only at the moments when the agent had to do something, such as find the right patient, the average across all seven systems tested was 32.3%. So have the agent read back the name, the number and the time before it books. The newest voice models above weren't part of this test.

## Meeting notes and tasks

The closest match is [VoicePing's comparison](https://voiceping.net/en/blog/research-meeting-summary-model-benchmark-2026/) of 15 models, updated in September. It gives 45% of the score to action items, because a wrong task or owner does real damage.

| Model | Quality |
| --- | ---: |
| Gemma 4 12B (open) | 82.92 |
| Gemma 4 31B (open) | 82.65 |
| GPT-5.6 Luna | 81.89 |
| Gemma 4 26B (open) | 80.84 |
| Qwen3.6 27B (open) | 80.22 |
| GPT-5.4 | 72.18 |

The authors say gaps under three points don't separate models, so the first five are all good candidates. Small open models do very well here. VoicePing sells a meeting product, it tested no Claude or Gemini models, and an AI judge did the marking without a check against people. We tested Claude ourselves in the next part.

## Staying with the facts

[Vectara's leaderboard](https://github.com/vectara/hallucination-leaderboard), last updated on 30 November, has models summarise articles and counts how often they claim something the article doesn't say. Lower is better.

| Model | Made up |
| --- | ---: |
| GPT-5.4 Nano | 3.1% |
| DeepSeek V4.1 Flash (open) | 4.2% |
| Gemma 4 26B (open) | 5.2% |
| GPT-6 Sol | 6.5% |
| Claude Opus 5.5 | 9.9% |
| Gemini 4 Argon | 12.1% |

Small models lead here, and the open ones do well. Longer summaries have more room for mistakes, and Claude's were nearly three times as long as Gemma's.

## Filling in fields

Lead, budget, close date, next step. The [Structured Output Benchmark](https://arxiv.org/abs/2604.25359) from April separates two things people mix up: whether the output has the right shape, and whether the values are correct. Shape is close to solved. Look at the values.

| Model | Values right |
| --- | ---: |
| GLM-4.7 (open) | 83.0% |
| Qwen3.5-35B (open) | 82.8% |
| GPT-5.4 | 82.5% |
| Gemini 2.5 Flash | 82.2% |
| Claude Sonnet 4.6 | 80.9% |

That is on ordinary text. On long meeting transcripts the best was 23.7%, so ask for a few fields at a time, and show the sentence each value came from. The models are from the spring, so use the metric more than the ranking.

## Check general ability too

A model can be good at one narrow thing and weak at everything around it. The [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) works well as a floor. This is version 5.1.1, measured on hosted endpoints at the reasoning setting shown.

[![Artificial Analysis Intelligence Index v5.1.1, read 25 December 2026: Claude Opus 5.6 Max 65, Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Sonnet 5.6 Max 59, GPT-6.2 Sol Max 54, DeepSeek V4.1 Flash 1214 Max 40, Claude Haiku 5.5 Max 34, DeepSeek V4.1 Flash 1017 Max 31, GLM-5.3-Flash Max 26.](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)

For a model you can host yourself, this is the [open-weights view](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence), with total and active parameters. [DeepSeek V4.1 Flash](https://artificialanalysis.ai/models/deepseek-v4-1-flash) scores 40 at Max in its December release. Some models above, such as [Gemma 4 26B](https://artificialanalysis.ai/models/gemma-4-26b-a4b), have no score on this version yet, and the speech models aren't part of it.

[![Open-weights models on Intelligence Index v5.1.1, read 25 December 2026, with total and active parameters: Kimi K3.1 Pro Max 43 (2.8T / 104B), DeepSeek V4.1 Flash 1214 Max 40 (552B / 16B), GLM-5.4 Max 37 (754B / 40B), Mistral 5 Flash Max 37 (422B / 24B), Amazon Ergo 35 (1.1T / 55B), Tencent Hy4 32 (774B / 50.2B), Muse Glimmer 1.5 Xhigh 31 (30B), Inkling 2 Small 28 (594B / 17B), GLM-5.3-Flash Max 26 (320B / 18B, from its model page), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B / 23B), Nemotron 3.5 Super VL 13 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)

## From a ranking to a choice

1. Pick one job. The one your customers would notice first.
2. Keep everyone near the top. Treat models within about three points as equal.
3. Take the cheapest of those, counted per finished task.
4. If it sends, books or changes something, look for a score over repeated tries.
5. Try two or three on your own calls and meetings. Ten are enough to start.

On these numbers, here is a sensible first list:

- Updating records: GPT-5.6 Luna and Gemini 3.8 Flash
- Email and calendar: GPT-6.2 Sol, then a bigger model if it isn't enough
- Transcripts with speaker names: Nemotron 3.5 Transcribe
- Answering the phone: Gemini Live 1, and Realtime1-Mini if you want an open model
- Meeting notes: Gemma 4 26B, GPT-5.6 Luna and DeepSeek V4.1 Flash

Step five is smaller than it sounds. We did it with 18 meetings, and that is the next part.

Every number was read from its source on 25 December 2026.
