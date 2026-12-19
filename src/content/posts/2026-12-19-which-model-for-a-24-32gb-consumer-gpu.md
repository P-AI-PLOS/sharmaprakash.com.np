---
title: "Which Model for a 24–32 GB Consumer GPU? Cascade-3, Qwen4-35B-A3B and Muse Glimmer 1.5 in December 2026"
date: "2026-12-19T19:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Three open-weight releases landed in December 2026, all pitching a local coding agent: NVIDIA's Cascade-3, Qwen4-35B-A3B and Meta's Muse Glimmer 1.5. Their release benchmarks overlap on nine suites but never on all three at once. A comparison from the cards, and which one fits which graphics card."
tags: ["local AI", "benchmarks", "Cascade-3", "Qwen4-35B-A3B", "Muse Glimmer", "MoE", "open weights"]
cover: "/images/blog/ai/aa-open-weights-index-2026-12-19.svg"
thumb: "/images/blog/ai/aa-open-weights-index-2026-12-19.svg"
use_featured_image: true
draft: false
---

December 2026 has been generous to anyone running coding agents on hardware they own. NVIDIA released [Nemotron-Labs Cascade-3](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B), Qwen shipped [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) on 4 December, and Meta released [Muse Glimmer 1.5 30B](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) on 18 December. All three pitch the same slot: a capable coding agent that fits a 24–32 GB consumer graphics card.

This post compares what the releases publish. It is not a local run; for Qwen4's measured speed and memory on my mini PC, see [Qwen4-35B-A3B on Shuri](/ai/qwen4-35b-a3b-on-shuri/). Where a number comes from matters as much as the number, so every table below says whose harness produced it.

## Three different bets

**Cascade-3** is NVIDIA's bet on agentic efficiency: a 30B mixture-of-experts with 3B active parameters, text-only, a hybrid Mamba-MoE post-trained from the Nemotron-3 Nano base with Cascade RL and multi-domain on-policy distillation across nearly a million environments spanning software engineering, terminal use, front-end coding, cybersecurity and 3D creation. It ships under the [OpenMDW 1.1 license](https://openmdw.ai/license/1-1/).

**Qwen4-35B-A3B** is Qwen's bet on the lookup table: 35B MoE with 3B active, plus a 20B-parameter n-gram engram and a 2B multi-token-prediction layer. It is the one that runs here, and the [Shuri post](/ai/qwen4-35b-a3b-on-shuri/) covers its files, tuning and what it ships.

**Muse Glimmer 1.5 30B** is Meta's bet on a single dense file: 29.6B parameters including its perception encoder, natively multimodal (image and video in), 1M+ token context, Apache 2.0, and two quantization-aware-trained schemes — INT4 and NVFP4 — that Meta tuned for 24/32 GB consumer hardware.

Two of the three see images. Qwen4 reads images — its vision encoder runs on Shuri — and Artificial Analysis lists video input for it; Glimmer is natively multimodal. Cascade-3 is the text-only one, and that is a real difference if your agent ever looks at a screenshot.

## The matrix

The fullest public comparison lives on NVIDIA's side: the [Cascade-3 model card](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) carries a table against Qwen3.6, Qwen3.8, Qwen4, Inkling 2 Mini and Muse Glimmer. Here it is, contenders first:

| Benchmark | Cascade-3 30B-A3B | Qwen4 35B-A3B | Muse Glimmer 1.5 30B | Qwen3.6 35B-A3B | Qwen3.8 27B | Inkling 2 Mini 26B-A5B |
| --- | --- | --- | --- | --- | --- | --- |
| SWE-Bench Verified | 75.7 | — | 76.0 | 73.4 | — | 79.2 |
| SWE-Bench Multilingual | 73.1 | — | 66.9 | 67.2 | — | 73.7 |
| SWE-Bench Pro v1 | 59.4 | — | 51.2 | 49.5 | 61.7 | — |
| SWE-Bench Pro v2 | 95.3 | — | — | — | — | — |
| SWE-Bench Pro v2 (Hard) | 79.2 | — | — | — | — | 77.9 |
| DeepSWE v1.1 | 55.4 | 61.8 | — | — | 42.2 | 48.2 |
| Terminal-Bench 2.1 | 85.3 | 85.7 | 51.7 | 44.9 | 73.0 | 71.6 |
| Terminal-Bench 4.0 | 19.1 | 19.9 | — | 0 | 3.3 | 5.6 |
| Terminal-Bench 4.1 | 18.5 | 21.2 | — | 0 | — | — |
| NL2RepoBench | 55.6 | 51.7 | — | 29.4 | 42.3 | — |
| CyberGym | 74.5 | — | — | 38.5 | 73.6 | — |
| BrowseComp | 70.5 | — | — | 66.0 | 70.5 | — |
| Tau3 | 72.9 | — | — | 67.2 | 75.5 | — |
| AIME26 | 93.8 | — | 94.7 | 92.7 | — | — |
| LiveCodeBench v6 | 84.2 | — | — | 80.4 | 90.3 | — |
| GPQA-Diamond | 84.8 | — | 83.5 | 86.0 | 89.2 | — |
| HLE (no tool) | 15.4 | — | 22.0 | 21.4 | 30.0 | — |

The table is NVIDIA's compilation; a dash means that vendor did not report the score. The Glimmer column is what NVIDIA's card reports for Glimmer. Meta's [own card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) reports a different set on its own harness — DeepSWE v1.1 (mini_swe_agent_v2) **74.1**, Terminal-Bench 4.1 via Artificial Analysis **34.9**, Qwen4 at 63.0 and 21.2 on the same two rows.

> [!WARNING]
> These numbers come from different labs, different harnesses and, on SWE-Bench Pro, different task sets: Qwen used a corrected set for Pro v1 while Meta used the original 731 tasks. They are a map of what each vendor claims, not a matched benchmark. Treat any single row as one lab's opinion of itself plus one of its competitors.

## Agentic coding: Cascade-3 vs Qwen4

[![Agentic coding benchmarks, each row on its own scale, Cascade-3 30B-A3B against Qwen4-35B-A3B: DeepSWE v1.1 55.4 and 61.8; Terminal-Bench 2.1 85.3 and 85.7; Terminal-Bench 4.0 19.1 and 19.9; NL2RepoBench 55.6 and 51.7. Compiled from the vendors' release benchmarks; setups vary.](/images/blog/ai/agentic-cascade-vs-qwen4-2026-12-19.svg)](/images/blog/ai/agentic-cascade-vs-qwen4-2026-12-19.svg)

On the four suites where both report, neither runs away with the matrix. Qwen4 takes DeepSWE v1.1 (61.8 against 55.4) and Terminal-Bench 4.0 (19.9 against 19.1), ties Terminal-Bench 2.1 (85.7 against 85.3), and Cascade-3 takes NL2RepoBench (55.6 against 51.7). And on Meta's harness, Qwen4 posts 63.0 on DeepSWE — higher than either number in NVIDIA's table.

Two things to keep in mind while reading this row of the matrix. Terminal-Bench 4.0 is below 20 for everyone who reports it, so the two leaders are separated by a rounding error on a suite that is genuinely hard. And Qwen3.6's 0 on Terminal-Bench 4.0/4.1 is a reminder that these scores collapse to nothing when a model was not built for the harness — the same suite, three points apart or zero, is a statement about training as much as about the model.

## SWE and knowledge: Cascade-3 vs Glimmer

[![Software engineering and knowledge benchmarks, each row on its own scale, Cascade-3 30B-A3B against Muse Glimmer 1.5 30B: DeepSWE v1.1 55.4 and 74.1, Glimmer from its own card; SWE-Bench Verified 75.7 and 76.0; SWE-Bench Pro v1 59.4 and 51.2; SWE-Bench Multilingual 73.1 and 66.9; GPQA-Diamond 84.8 and 83.5. Setups vary.](/images/blog/ai/swe-cascade-vs-glimmer-2026-12-19.svg)](/images/blog/ai/swe-cascade-vs-glimmer-2026-12-19.svg)

SWE-Bench Verified is a tie at 75.7 against 76.0, with Inkling 2 Mini still the high on that row at 79.2. Cascade-3 leads SWE-Bench Pro v1 (59.4 against 51.2) and Multilingual (73.1 against 66.9), and the two are close on GPQA-Diamond (84.8 against 83.5). The exception is DeepSWE v1.1, where Glimmer's card claims 74.1 — on Meta's own harness, where Qwen4 posts 63.0 and Inkling 48.2. That is the biggest single number in this post and it comes from Meta's own evaluation, so I would want it repeated on a common harness before reorganising a stack around it.

## Where the three never meet

No suite in this set reports all three. Qwen4 is absent from the SWE and GPQA rows; Glimmer is absent from the agentic ones; Cascade-3 is the only model that appears on every row the other two touch. That is itself a finding: each lab publishes where it is strong, and a purchase decision has to be made from a matrix with holes in it.

Meta's card covers the agent side NVIDIA's does not, with the same rival columns at Xhigh: AA-Briefcase v1.1 Elo (Glimmer 1547, Qwen4 1485, Qwen3.8 1391, Inkling 1263), AutomationBench (65.0, 57.9, 48.2, 41.8), Agent's Last Exam v1.1 (39.7, 28.9, 24.8, 20.7) and DeepSearchQA (90.7, 88.6, 85.2, 87.2). Glimmer leads all four and Qwen4 beats both smaller rivals on each — the clearest ordering this post has, on the suites that most resemble an actual agent.

What the matrix also does not cover: matched runs on one card (that is what my running log is for), instruction-following and tool-calling suites beyond Tau3, BrowseComp and the AA agent set, and code quality past SWE — review, long-horizon maintenance, whether the agent leaves the tree tidy. Speed and memory are not in the matrix at all.

## The capability index — and who is not on it

For capability against what the frontier charges, I use the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models). On the [open-weights leaderboard](https://artificialanalysis.ai/models/open-source) read 19 December (v5.1), Muse Glimmer 1.5 (Xhigh) scores **31** and Qwen4-35B-A3B (Xhigh) **24**. Cascade-3 was not listed, so there is no index score for it here, and I will not guess one.

[![Artificial Analysis Intelligence Index v5.1, read 19 December 2026, hosted endpoints at the settings shown: Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Opus 5.5 Max 55, GPT-6.2 Sol Max 54, Grok 4.7 Xhigh 34, Muse Glimmer 1.5 Xhigh 31, Qwen4-35B-A3B Xhigh 24.](/images/blog/ai/aa-intelligence-index-2026-12-19.svg)](/images/blog/ai/aa-intelligence-index-2026-12-19.svg)

[![Open-weights models on the Artificial Analysis Intelligence Index v5.1, read 19 December 2026, total parameters in brackets: Kimi K3.1 Pro 43 (2.8T), DeepSeek V4.1 Flash 1214 Max 38 (552B), Mistral 5 Flash Max 37 (422B), Amazon Ergo 35 (1.1T), Tencent Hy4 32 (774B), Muse Glimmer 1.5 Xhigh 31 (30B dense), Inkling 2 Small 28 (594B), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B), Nemotron 3.5 Super VL 13 (120B). Cascade-3 was not listed.](/images/blog/ai/aa-open-weights-index-2026-12-19.svg)](/images/blog/ai/aa-open-weights-index-2026-12-19.svg)

Model pages: [Qwen4-35B-A3B](https://artificialanalysis.ai/models/qwen4-35b-a3b), [Muse Glimmer 1.5](https://artificialanalysis.ai/models/muse-glimmer-1-5). These scores come from hosted endpoints at the reasoning settings shown; a quantized file on your own card can score lower.

## Fitting a 24–32 GB card

**Glimmer** is the only one of the three whose vendor ships quantizations tuned for exactly that tier: INT4 and NVFP4, both trained through quantization-aware distillation, on a dense 29.6B file with the perception encoder included and 1M+ token context. On a 24 GB card it is the only candidate with a vendor-blessed path.

**Qwen4** is a 32 GB card story on the published file sizes: the weights file alone is 24.7 GB, so it does not fit a 24 GB card with any context left, while a 32 GB card can hold it with the 11.5 GB engram table parked in system RAM — the arrangement the [Shuri post](/ai/qwen4-35b-a3b-on-shuri/) documents. That is arithmetic on published sizes, not a measurement; my measurement is on a 64 GB iGPU box, not on a consumer card.

**Cascade-3**'s card does not publish a quantized footprint, so I will not guess one. 3B active parameters make it cheap to run; the open question is whether the full 30B of weights fits alongside your context.

## Verdict, for now

The matrix does not pick one winner; it splits by suite and by card. If you need vision or have 24 GB, Glimmer is the only one of the three with a clear path. If you have 32 GB and want a text-only coding agent, Qwen4 is the one I have actually run and tuned here, and Cascade-3 has the broadest published agentic coverage — including the only SWE-Bench Pro v2 numbers anyone has posted. Neither claim is measured on the other's card.

What would settle it is the thing none of these cards can give: one harness, one card, matched quantizations, three files. That is the next entry in the running log if any of these files land on Shuri.