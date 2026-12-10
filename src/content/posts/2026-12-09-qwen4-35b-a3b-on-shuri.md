---
title: "A Bigger File, Faster Again: Qwen4-35B-A3B on Shuri"
date: "2026-12-09T20:00:00+05:45"
last_modified_at: "2026-12-10T12:50:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Two weeks after Inkling 2 Mini won Shuri, a model twice its size took the slot. It writes about 40% faster, and a day of tuning added nearly half again. The price is memory."
tags: ["local AI", "homelab", "Qwen4-35B-A3B", "Inkling", "Qwen3.8-27B", "llama.cpp", "Vulkan", "MoE"]
series: local-model-benchmarks
seriesOrder: 2
cover: "/images/blog/ai/qwen4-35b-a3b-on-shuri.png"
thumb: "/images/blog/ai/qwen4-35b-a3b-on-shuri.png"
use_featured_image: true
draft: false
---

I asked Qwen4-35B-A3B the same first question I'd asked Inkling 2 Mini: the sum of 17 and 25. It also said **42**, from a pair of files that together take up twice the room Inkling did.

Two weeks ago I [compared Inkling 2 Mini with Qwen3.8-27B on Shuri](/ai/inkling-2-mini-vs-qwen-on-shuri/) and kept Inkling, because the slightly bigger file answered three times as fast. On 4 December I replaced it with Qwen4-35B-A3B, and the pattern repeated. The file grew again and the answers got quicker again.

## Twice the shelf space

Shuri is still the Minisforum UM880 Plus: a Ryzen 7 8845HS, 64 GB of DDR5, and a Radeon 780M that borrows from that memory. I run the [Unsloth `UD-Q4_K_XL` GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF), which comes as two files. The first holds the model's weights, 24.7 GB. The second is an 11.5 GB n-gram embedding table, which Qwen calls the engram: ten million bigrams and trigrams that the model looks up at its second layer. llama-bench reports the pair as 33.74 GiB. Inkling's single file was 16.41 GiB.

Like Inkling, Qwen4-35B-A3B is a mixture-of-experts model. Qwen lists 35 billion parameters with 3 billion active per token, plus 20 billion in the n-gram table and 2 billion in a multi-token prediction (MTP) layer. That's why llama-bench counts about 56 billion parameters in total. Like last time, I measured the whole setup, so I can't assign the speed to any one of those numbers. [A primer on model files and mixture of experts](/ai/gguf-quantization-dense-moe-model-files/)

The n-gram table doesn't need the GPU. The service keeps it in system RAM with `--override-tensor per_layer_token_embd=CPU` and puts everything else on the 780M.

[![Where Qwen4-35B-A3B's two files live on Shuri. The 24.7 GB weights file (35 billion parameters, 3 billion active per token, with the 2-billion-parameter MTP layer inside it) goes to the Radeon 780M through GTT, the system memory the GPU maps. The 11.5 GB n-gram table, ten million bigrams and trigrams looked up at the second layer, stays in system RAM for the CPU via -ot per_layer_token_embd=CPU. Both places are Shuri's 64 GB of DDR5. llama-bench reports the pair as 33.74 GiB; Inkling 2 Mini's single file was 16.41 GiB.](/images/blog/ai/qwen4-shuri-files-2026-12-09.svg)](/images/blog/ai/qwen4-shuri-files-2026-12-09.svg)

## Same command, third model

I ran the same llama-bench command as last time and added only that override. Writing 128 tokens now takes **under 7 seconds** with MTP off, down from under 10 with Inkling and about 31 with Qwen3.8-27B.

[![The same llama-bench command on the Radeon 780M, tokens per second. Reading 512 tokens: Qwen4-35B-A3B UD-Q4_K_XL 343.08, Inkling 2 Mini IQ4_NL 160.49, Qwen3.8-27B Q4_K_M 94.86. Writing 128 tokens at short context: 18.95, 13.48 and 4.14. Writing after a 4,096-token prefix: 18.18 and 11.35; Qwen3.8-27B was not run.](/images/blog/ai/qwen4-three-models-2026-12-09.svg)](/images/blog/ai/qwen4-three-models-2026-12-09.svg)

Qwen4-35B-A3B reads a prompt more than twice as fast as Inkling did. Context matters less to it, too. After a 4,096-token prefix it loses 4% of its writing speed, where Inkling lost 16%. Further out it depends on the cache format. With llama-bench's default f16 cache it had barely slowed by 16,384 tokens. With the Q8_0 cache the service uses, it slowed more and then recovered a little by 32,768, probably because llama.cpp's sparse-attention path for a Q8_0 cache only switches on at about 32,000 cached tokens.

[![Qwen4-35B-A3B writing speed against tokens already in context, llama-bench on Shuri, tokens per second. f16 cache on install day: 20.3 at 0 and 19.4 at 16,384. Q8_0 cache, as the service uses: 19.13 at 0, 16.12 at 16,384 and 16.98 at 32,768. A marker at about 32,000 tokens shows where llama.cpp's sparse-attention path for a Q8_0 cache switches on.](/images/blog/ai/qwen4-context-depth-2026-12-09.svg)](/images/blog/ai/qwen4-context-depth-2026-12-09.svg)

Three layers in four use Gated DeltaNet, a linear-attention design with a fixed-size state; the fourth uses Qwen's sparse attention. That fits what I saw, but I haven't tested it on its own.

## The numbers, if you want to rerun it

The Qwen4-35B-A3B rows come from llama.cpp [b12973](https://github.com/ggml-org/llama.cpp/releases/tag/b12973) on 9 December. The other two rows are from [b12651](https://github.com/ggml-org/llama.cpp/releases/tag/b12651) in November, because Qwen4 support landed after that build. Some of the difference may be the newer build. Everything else matched: full GPU offload, Flash Attention, eight CPU threads, three runs each, and the averages shown. I stopped the live service for the benchmark, so nothing else was using the GPU. Earlier that day, before the update described below, the older copy of the weights measured 350.81 and 19.37. On install day it measured 379 tok/s reading and 20.3 writing, so expect some noise between sessions.

```sh
llama-bench -m "$model" -p 512 -n 128 -ngl 99 -t 8 -fa on -r 3 \
  -ot per_layer_token_embd=CPU
llama-bench -m "$model" -p 0 -n 128 -d 4096 -ngl 99 -t 8 -fa on -r 3 \
  -ot per_layer_token_embd=CPU
```

Point `model` at the first of the two GGUF files. llama.cpp finds the second one beside it. These are throughput tests for text on one machine. Model quality would need a different experiment.

## The update that made it faster again

Three days after I installed it, Unsloth published an "official Qwen4 MTP update" for these GGUFs. The multi-token prediction layer lives inside the weights file, so I downloaded the new 24.7 GB file and kept the old one. The n-gram table didn't change. [Unsloth's MTP guide](https://unsloth.ai/docs/models/qwen4#mtp-speculative-decoding)

MTP lets the model guess a few tokens ahead and then check them all in one pass. Every guess it accepts is a token it didn't have to write one at a time. On install day the old layer reached 21–21.5 tok/s with about 39% of its guesses accepted. That gain seemed too small for the extra moving part, so I left it off.

With MTP off, the update changed nothing that matters: the new file benchmarks within about 2% of the old one. With MTP on, I gave both files the same three prompts, two runs each: a Python function with tests, a short story and a word problem about two trains. Each answer was 512 tokens, written greedily at temperature 0, one request at a time.

[![Writing 512 tokens, one request, greedy, tokens per second, with the share of guesses accepted. Before the update: MTP off 18.48; 2-token guesses 23.81 (61% accepted); 3-token guesses 21.17 (45%). After the update: MTP off 18.41; 2-token guesses 25.30 (66%, 37% faster than MTP off); 3-token guesses 25.03 (58%).](/images/blog/ai/qwen4-mtp-update-2026-12-09.svg)](/images/blog/ai/qwen4-mtp-update-2026-12-09.svg)

The new layer guesses better at both lengths. With 2-token guesses it writes **37% faster than MTP off**. What I asked for mattered as much as the file. The train problem reached 30.5 tok/s with 3-token guesses, and the story managed 19.1, barely more than with MTP off. A story has fewer predictable next words than a sum. With the old layer, longer guesses were a loss: 3 tokens per guess was slower than 2.

Those were single requests with greedy sampling. The service runs two slots and samples at temperature 1.0, which usually accepts fewer guesses, so I tested that setup too: 262,144 tokens of context across two slots, the same three prompts and 512-token answers.

| Service settings, temperature 1.0 | MTP off | MTP, 2-token guesses |
| --- | ---: | ---: |
| One request | 18.87 tok/s | **24.32 tok/s** (60% accepted) |
| Two requests at once, each | 14.71 tok/s | **15.81 tok/s** |
| GPU-mapped memory | 25.6 GiB | 27.5 GiB |

The gain shrinks when two requests share the GPU, because both are already competing for its compute and drafting needs more. It's still a gain, and the extra 1.9 GiB still leaves about 2 GiB under the cap, so MTP is now on for Shuri's service with `--spec-type draft-mtp --spec-draft-n-max 2`.

[![MTP with one request and with two, tokens per second, with how busy the GPU was, from a one-prompt diagnostic run (the story prompt) on llama.cpp b13098. One request: MTP off 19.05 (GPU 95.8% busy), MTP on 23.14 (21% faster, GPU 93.5%). Two requests at once, both streams added together: MTP off 29.45 (14.65 + 14.80, GPU 95.0%), MTP on 29.52 (14.70 + 14.82, 0.2% faster, GPU 95.5%).](/images/blog/ai/qwen4-mtp-gpu-busy-2026-12-09.svg)](/images/blog/ai/qwen4-mtp-gpu-busy-2026-12-09.svg)

The GPU explains why. A single request already keeps it about 95% busy. Later, on b13098, I ran a one-prompt check with the story, the prompt that drafts worst: MTP made one request 21% faster, but two requests at once wrote 29.45 tok/s together without it and 29.52 with it, 0.2% more. Its guesses were accepted 57% of the time alone and 49% in the pair. Drafting only pays while the GPU has spare compute, so with two requests it helps only on prompts where most guesses land.

## Faster again by the evening

The model file was only part of it. On the same day, a newer llama.cpp build and one more drafting flag took Shuri's answers from 18.9 to 27.6 tokens a second, without touching the hardware or the weights.

[![Qwen4-35B-A3B on Shuri, one request, tokens per second, 9 December 2026: install day with MTP off on llama.cpp b12973, 18.87; with the updated MTP layer, 24.32 (+29%); on llama.cpp b13098, 26.80 (+10%); with probabilistic drafting, 27.64 (+3%), which is what runs now.](/images/blog/ai/qwen4-shuri-tuning-2026-12-09.svg)](/images/blog/ai/qwen4-shuri-tuning-2026-12-09.svg)

| Step · service settings, temperature 1.0 | One request | Two at once, each |
| --- | ---: | ---: |
| Install day: llama.cpp b12973, MTP off | 18.87 tok/s | 14.71 tok/s |
| + the updated MTP layer, 2-token guesses | 24.32 tok/s | 15.81 tok/s |
| + llama.cpp [b13098](https://github.com/ggml-org/llama.cpp/releases/tag/b13098) | 26.80 tok/s | 17.59 tok/s |
| + `--spec-draft-sampling probabilistic` | **27.64 tok/s** | **18.04 tok/s** |

The newer build is faster on its own, too. The same llama-bench command on [b13098](https://github.com/ggml-org/llama.cpp/releases/tag/b13098) reads 512 tokens at 385.01 tok/s, writes 128 at 20.64, and writes after a 4,096-token prefix at 20.02, up from 343.08, 18.95 and 18.18. Its release notes include an MTP fix for Qwen4 and Vulkan shader changes for AMD's RDNA3 and RDNA4 GPUs, the family the 780M belongs to. I didn't test which change did what.

Probabilistic drafting samples the guesses instead of always taking the most likely one, then checks them by rejection sampling. Answers come from the same distribution as without drafting, and more of the guesses were accepted: 65% instead of 63%. It's a small gain, about the size of the run-to-run noise for one request, and 5% with two requests at once. I measured that last step on [b13099](https://github.com/ggml-org/llama.cpp/releases/tag/b13099), which benchmarked the same as b13098.

Some things didn't help. Keeping the n-gram table resident in memory changed nothing, probably because Linux keeps most of the file cached anyway: right after a restart, 79% of it was already in the page cache. Neither did the two Vulkan matrix-vector switches I tried, `GGML_VK_FORCE_MMVQ` and `GGML_VK_DISABLE_MMVQ`. Three-token guesses were still slower than two with the fixed MTP code. And reading a 12,046-token prompt took about 326 tokens a second with or without any of it.

## Does it hold on long answers?

*Added 10 December 2026.* Every MTP number above comes from 512-token answers. A reader asked about long outputs: on their 9070 XT, MTP looked great in a short test, but over a full run with long reasoning chains it made no difference at all. So I checked on Shuri. I wrote three hard prompts of my own, in maths, physics and algorithms, and let the model think. The answers ran to 14,600–16,400 tokens. I ran each prompt once with the service as it runs now and once with the three MTP flags removed, one request at a time, at temperature 1.0 on b13098.

[![Long reasoning answers on Shuri, one request, tokens per second, llama.cpp b13098, thinking on, temperature 1.0, three answers of 14.6K–16.4K tokens. MTP off over the whole answer 17.83 (17.80–17.88); MTP on 25.70, 44% faster. MTP off between 8K and 16K tokens in 17.43 (17.34–17.59); MTP on 25.55, 47% faster.](/images/blog/ai/qwen4-long-mtp-2026-12-10.svg)](/images/blog/ai/qwen4-long-mtp-2026-12-10.svg)

| Long answer, one request | MTP off | MTP on |
| --- | ---: | ---: |
| Maths | 17.82 tok/s | 27.11 tok/s (84% accepted) |
| Physics | 17.88 tok/s | 25.45 tok/s (74% accepted) |
| Algorithms | 17.80 tok/s | 24.54 tok/s (70% accepted) |
| From 8K to 16K tokens in, mean | 17.43 tok/s | **25.55 tok/s** |

On Shuri the gain holds: about 44% over the whole answer, and it doesn't fade with depth. Both arms slow by about 1 tok/s as the context fills, but between 8K and 16K tokens in, MTP is still 47% ahead. That's more than the 37% from short greedy answers, though the prompts and sampling differ. I also reran the physics prompt with MTP on after restoring the service, and it came in at 26.68. Another test request shared the GPU for 2 of the maths run's 10 minutes, and I've kept that run in: sharing could only have lowered its number. By this time the service also had a small coding adapter loaded, which I'll write about in the next post.

I can only speak for this GPU. With about 90 GB/s of shared memory, the 780M spends most of each token waiting for weights, so checking two drafted tokens in the same pass costs little.

## Strata, second try

Last time [Strata](https://github.com/Niko1221/Strata/releases/tag/v0.2.29) read Inkling's prompts faster and wrote its answers slower. Its v0.2.29 release has a Qwen4 engine that can use the same Unsloth files, so I built it from source for the 780M, which Strata supports only as an [experimental, opt-in port](https://github.com/Niko1221/Strata/blob/v0.2.29/docs/RADEON_780M.md).

The first attempt crashed on the first real prompt. The GPU's command queue stopped responding, and the kernel reset the GPU twice. Strata's 780M guide names the fix, a kernel setting that turns off compute wave save and restore (`amdgpu.cwsr_enable=0`). After setting it and rebooting, the whole benchmark ran without a single reset.

That first clean run wasn't a fair fight: Strata ran greedy at temperature 0, one request at a time, while llama.cpp sampled at temperature 1.0. So I ran both again in the same window with the same client, temperature 1.0, thinking on, MTP with 2-token guesses, one request at a time, and prompts of the same token lengths.

[![Strata 0.2.29 against llama.cpp b13098 in matched runs at temperature 1.0, each row on its own scale. Writing 512-token answers, mean of 6: Strata 25.8 tok/s, llama.cpp 25.0. Reading a 508–531-token prompt: 379–380 against 265–274 tok/s. Reading a 4,064–4,076-token prompt: 496–509 against 320–328 tok/s. Two requests at once, each stream: Strata 15.2 tok/s with 8K context, llama.cpp 18.04 with 256K. Guesses accepted: 70.6% against 66.7%. GPU-mapped memory, lower is better: 24.5 against 28.2 GiB.](/images/blog/ai/qwen4-strata-vs-llamacpp-2026-12-09.svg)](/images/blog/ai/qwen4-strata-vs-llamacpp-2026-12-09.svg)

Writing is a tie: the per-prompt numbers overlap, and the 3% gap is inside the noise of sampling at temperature 1.0. Reading is not. Strata reads prompts 40 to 55% faster than llama.cpp, and it needs about 4 GiB less GPU-mapped memory, though about 6 GB more ordinary RAM. How much that matters depends on the traffic. llama.cpp keeps the start of a conversation cached, so it only reads what's new: across the 198 requests Shuri served in the two days before this test, the median needed 388 new prompt tokens, and 23% needed 2,000 or more. Faster reading would help that quarter of the traffic. Two settings the [780M owners in Strata's issue tracker](https://github.com/Niko1221/Strata/issues/8019) use, `STRATA_HC_Q8=1` and `STRATA_HIP_WMMA=1`, added a few percent more in a single pass, too little to call.

Shuri's service answers two requests at once, so I tested that too. Strata on AMD serves one request at a time unless you ask for more; with two slots (`--batch 2 --batch-mtp`), each stream wrote at 15.2 tok/s, 29.1 for both together. llama.cpp's two slots manage 18.04 each, about 36 together, and that was with 256K tokens of context against Strata's 8K. In some of those pairs Strata's second request barely drafted at all.

So llama.cpp still runs the service. It's ahead where Shuri's traffic is shared, while Strata's [780M port](https://github.com/Niko1221/Strata/blob/v0.2.29/docs/RADEON_780M.md) is marked experimental and opt-in, needs a kernel setting to stay up, and has had three clean runs on this machine. The prompt-reading gap is the reason I'll keep trying it.

I also built llama.cpp's current source, with a [fix for slow prompt reading](https://github.com/ggml-org/llama.cpp/pull/33651) on this exact driver, and a [pull request that adds DFlash2 drafting](https://github.com/ggml-org/llama.cpp/pull/33695) for Qwen4. Neither beat the b13098 release: the source build wrote about 7% slower, and DFlash2 with 3-token drafts matched b13098 for one request (27.52 against 27.64 tok/s) but lost 13% with two at once.

## How much model that buys

Speed is only half of the question. The other half is how capable the local model is next to the ones I pay for. For that I use the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models/qwen4-35b-a3b), which runs each model through the same set of reasoning, coding, agentic and knowledge tests and reports one score.

[![Artificial Analysis Intelligence Index v5.0.2, read 9 December 2026: Claude Fable 5.2 Max 65, GPT-6.2 Astra Max 62, Gemini 4 Neon Xhigh 62, Claude Opus 5.5 Max 59, GPT-6.2 Sol Max 57, Claude Sonnet 5.5 Max 55, Claude Haiku 5.5 Max 37, Grok 4.7 Xhigh 35, Qwen4-35B-A3B Xhigh 25, Inkling 2 Mini 20.](/images/blog/ai/aa-intelligence-index-2026-12-09.svg)](/images/blog/ai/aa-intelligence-index-2026-12-09.svg)

Qwen4-35B-A3B scores **25**, up from Inkling 2 Mini's 20. Artificial Analysis puts that well above the median of 11 for open-weights models between 4 and 40 billion parameters. The frontier models in my subscriptions score 55 to 65, more than twice as much, and even Claude Haiku 5.5 scores 37. So Shuri runs a capable model, and it still isn't close to what I'd hand a hard problem.

The comparison that matters more for a homelab is against other open-weights models, the ones I could download. Artificial Analysis keeps a [separate open-weights leaderboard](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence), with each model's size beside its score.

[![Open-weights models on the Artificial Analysis Intelligence Index v5.0.2, read 9 December 2026, with total and active parameters: Kimi K3.1 Pro 47 (2.8T / 104B), Amazon Ergo 38 (1.1T / 55B), Tencent Hy4 35 (774B / 50.2B), Ling 3.2 Flash 33 (560B / 25B), DeepSeek V4.1 Flash Max 32 (552B / 16B), Inkling 2 Small 31 (594B / 17B), Mistral Large 4 High 26 (1.1T / 52B), Qwen4-35B-A3B Xhigh 25 (35B / 3B), K2 Horizon 375B A23B 18, Beam 1.0 18 (501B / 23B), Nemotron 3.5 Super VL 14 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-09.svg)](/images/blog/ai/aa-open-weights-index-2026-12-09.svg)

Every open model that scores higher has between 552 billion and 2.8 trillion parameters. Qwen4-35B-A3B has 35 billion, and it's the only model on the list small enough to run on Shuri. Within 22 points of the best open model and a fraction of its size is a good place to be for a mini PC.

These scores come from hosted endpoints; Qwen4-35B-A3B's was measured at its Xhigh reasoning effort. Shuri runs a 4-bit file with Qwen's default thinking settings, so its score could be lower. I haven't measured that.

## The price is memory

Inkling left room for other models. Qwen4-35B-A3B doesn't. With two request slots, 131,072 tokens each, Q8_0 KV caches and MTP, the service on b13098 uses about 26.8 GiB of GPU-addressable memory, out of a cap of 29.8 GiB. That cap is the kernel's default for GTT, the system memory the GPU can map: half of RAM. Another 11.7 GB of system RAM holds the n-gram table and CPU buffers. Shuri also runs a CI virtual machine of about 14 GB, which leaves about 8 GB of headroom.

[![Shuri's memory with Qwen4-35B-A3B running. GPU-addressable memory (GTT), capped at 29.8 GiB: the service uses 26.8 GiB for weights, KV caches and MTP, leaving 3.0 GiB free. System RAM, 64 GB of DDR5: the GPU-mapped 26.8 GiB (28.8 GB), 11.7 GB for the n-gram table and CPU buffers, about 14 GB for the CI virtual machine and about 8 GB of headroom.](/images/blog/ai/qwen4-shuri-memory-2026-12-09.svg)](/images/blog/ai/qwen4-shuri-memory-2026-12-09.svg)

So Qwen4-35B-A3B is the only model Shuri runs now. Bonsai 2 and Inkling 2 Mini are switched off, and Ollama's larger models can't load beside it. Their files are still on disk for a rollback. Two requests at once each get about 18 tok/s. A third waits in line: with three sent together, two started within a second, and the third started at 21.6 seconds, just after the first two finished.

## What a dedicated GPU would do

In October I wrote that an Intel Arc Pro B70 was [on its way to sit beside Shuri](/homelab/my-homelab-10g-minisforum-upgrade/), so I looked up what other people get from this model on a discrete card. These are their numbers, not mine, from the first week of December. Builds, quantizations and drafting settings vary, so treat them as rough reference points, not a matched benchmark.

[![Qwen4-35B-A3B writing speed with MTP off, tokens per second. Other people's numbers from the first week of December 2026, except the 780M: RTX 3090 (936 GB/s) 122.3 on CUDA and 102.7 on Vulkan; Arc Pro B70 (608 GB/s) 83.6 on Vulkan and 77.5 on Strata; Radeon AI PRO R9700 (640 GB/s) 75.9 on Vulkan; Radeon 780M in Shuri (about 90 GB/s shared) 18.95 on Vulkan.](/images/blog/ai/qwen4-dedicated-gpus-2026-12-09.svg)](/images/blog/ai/qwen4-dedicated-gpus-2026-12-09.svg)

| GPU · memory bandwidth | Write, MTP off | Write, with drafting | Read 512 tokens | Setup |
| --- | ---: | ---: | ---: | --- |
| **Radeon 780M (Shuri)** · ~90 GB/s shared | **18.95 tok/s** | **25.3 tok/s** | **343 tok/s** | llama.cpp Vulkan, `UD-Q4_K_XL`, this post |
| RTX 3090 · 936 GB/s | 102.7 tok/s | — | 2,596 tok/s | llama.cpp Vulkan, `UD-Q4_K_M` · [kimono-oyaji](https://kimono-oyaji.com/en/qwen4-35b-a3b-rtx3090-vs-qwen38-27b-en/) |
| RTX 3090 · 936 GB/s | 122.3 tok/s | 177.7 tok/s (MTP, 2 tokens) | 3,051 tok/s | llama.cpp CUDA, `UD-IQ4_XS` · [sudoingX](https://github.com/sudoingX/qwen4-35b-mtp) |
| Radeon AI PRO R9700 · 640 GB/s | 75.9 tok/s | 85 tok/s (MTP, 1 token) | — | llama.cpp Vulkan, `UD-Q4_K_XL` · [llamaperf](https://llamaperf.com/gpu/radeon-ai-pro-r9700-32gb) |
| Arc Pro B70 · 608 GB/s | 83.6 tok/s | — | 1,855 tok/s | llama.cpp Vulkan, `Q4_K_M` · [Hugging Face](https://huggingface.co/foobarbif/Qwen4-35B-A3B-B70-GGUF) |
| Arc Pro B70 · 608 GB/s | 77.5 tok/s | 115.8 tok/s (MTP, `UD-IQ4_XS`) | — | Strata, `UD-Q4_K_XL` · [Strata #7973](https://github.com/Niko1221/Strata/issues/7973) |

On llama.cpp, each card writes four to six and a half times as fast as the 780M, and reads a prompt five to nine times as fast. Their memory moves data seven to ten times as fast as Shuri's shared DDR5, so the cards don't turn all of that bandwidth into tokens yet. Every one of these setups keeps the n-gram table in system RAM, as Shuri does, so the 32 GB cards need about 20 GB of card memory for the weights and the rest for context.

Drafting numbers are the hardest to compare. Mine come from greedy 512-token chat answers, and the others use their own prompts and draft lengths. On the Arc B70, llama.cpp's SYCL backend [fell back to the CPU for this model](https://huggingface.co/foobarbif/Qwen4-35B-A3B-B70-GGUF) at 2.35 tok/s, which is why both B70 rows use Vulkan or Strata.

## What's plugged in now

Qwen4-35B-A3B starts with Shuri on the port Bonsai 2 used. Open WebUI, my LiteLLM gateway and the model relay on my homelab server all point at it, and each was checked with a live completion when I switched. A tool-call request came back correct at 20.4 tok/s.

The real workload is my Pi coding agents. Since the switch, the factory's coding runs have made about 1,770 requests through the gateway and roughly 4,000 tool calls on Qwen4-35B-A3B, and they shipped nine pull requests. Their only failures were network outages, timeouts and Shuri restarting. In about 4,900 tool calls, no reasoning text or raw tool-call markup leaked into an answer. One quirk: the chat template accepts only the low, high and xhigh reasoning levels, so Pi's "medium" setting got an error. My Hermes agents finished a clean tool-using turn on it when I pointed one at Shuri, but day to day they still run on Claude, with a hosted Qwen as the fallback.

Long context holds up, at least for finding things. I hid random codes in text from *Moby-Dick* at 10%, 50% and 90% of the way through prompts of 32,000, 64,000 and 116,500 tokens, and asked for each one back. It got all nine, plus a tenth question that needed two codes from opposite ends of a 64,000-token prompt. That's one try per question and a lookup, not reasoning over the whole text. It's also slow: reading a 116,500-token prompt took about ten and a half minutes, at roughly 183 tok/s. A full 131,072-token slot couldn't fit the prompt plus an answer, so I stopped just short of it.

Since 10 December it also reads images. The 858 MiB image encoder fits on the GPU beside everything else, with about half a GiB to spare. It got all 12 of my test questions right, from reading a code exactly to reading values off this post's charts, and text speed didn't change. The next post has the details. The stopwatch says this is the fastest model Shuri has run, and after a day of tuning, a single answer now arrives at about 27 tok/s. Whether it's the best one needs a test the stopwatch can't run.
