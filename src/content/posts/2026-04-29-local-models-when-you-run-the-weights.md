---
draft: false
title: "Local Models: When You Run the Weights Yourself"
date: "2026-04-29T10:00:00+05:45"
category: ["AI"]
categories: ["ai"]
directory: ai
excerpt: "Inference stays on your machine. No per-token bill. No rate limits. The tradeoffs are real, but for the right use case, running local models is the right call."
cover: "/images/blog/ai/local-models-when-you-run-the-weights.png"
thumb: "/images/blog/ai/local-models-when-you-run-the-weights.png"
last_modified_at: "2026-11-30T10:00:00+05:45"
use_featured_image: true
series: ai-stack
seriesOrder: 5
---

A client engagement last year had a strict data handling requirement: no source code could be sent to third-party services without legal review and explicit approval. That ruled out Claude, GPT-4, Copilot, and every other cloud-hosted coding assistant. The alternative was either no AI tooling or running models locally.

I set up Ollama with Qwen2.5-Coder that afternoon. It was running usably within 20 minutes. The code quality was good enough to keep for the duration of the engagement.

Local models have real tradeoffs. But for the right use case — data sovereignty, no per-token bill, no rate limits, air-gapped environments — they're the right call.

---

## The models worth running locally

### Qwen2.5-Coder (Alibaba)

A strong open-weight coding family, and the one I started with. It comes in [six sizes](https://qwenlm.github.io/blog/qwen2.5-coder-family/): 0.5B, 1.5B, 3B, 7B, 14B, and 32B. The 7B handles the majority of tasks competently. For the 32B, Alibaba's release notes report an Aider score of 73.7, which they describe as comparable to GPT-4o at the time (November 2024). That is one vendor-reported benchmark, not a general equivalence with cloud models, and newer open-weight families have shipped since — check a current leaderboard before treating any model as "the strongest".

Apache 2.0 licensed, except the 3B, which uses the more restrictive Qwen Research license. Available on Hugging Face.

If you want one model to start with, this is a reasonable first pick.

### CodeLlama (Meta)

The established workhorse. Predates the Qwen series; has broader tool integration and community support as a result. Strong at fill-in-the-middle code completion — if autocomplete is your primary use case and you want the most widely supported option, CodeLlama is a solid choice.

Available in 7B, 13B, and 34B. Multiple variants: CodeLlama (general), CodeLlama-Instruct (chat-style), CodeLlama-Python (Python-focused).

### Codestral (Mistral AI)

22B parameter model, optimised specifically for code. Supports fill-in-the-middle. Released under [Mistral's non-production license](https://huggingface.co/mistralai/Codestral-22B-v0.1), not Apache 2.0 — read the license before any commercial use. Strong at 80+ languages, with notably good performance on less-common languages compared to smaller specialised models.

Slower than 7B models, requires more VRAM, but the quality step up is real for complex tasks.

### DeepSeek-Coder-V2 (open weights)

Available as open weights in [two sizes](https://github.com/deepseek-ai/DeepSeek-Coder-V2): Lite at 16B total parameters and the full model at 236B (serious hardware required). Both are mixture-of-experts (MoE) models, so only part of the network is active for each token: 2.4B parameters for Lite and 21B for the full model.

The Lite version is a good option if you want a DeepSeek model without the data residency concerns. Don't assume it matches what DeepSeek's hosted API serves — the project doesn't say the API runs these weights. On speed, MoE cuts the compute per token, so Lite can generate faster than a dense 16B model, but you still need memory for all 16B parameters. How much faster depends on your runtime and hardware; measure it.

---

## Hardware requirements

A rough guide to what runs where:

| Model size | Min VRAM | Hardware examples |
|---|---|---|
| 7B (Q4 quantised) | 6GB | M1 MacBook Pro, RTX 3060 |
| 13B (Q4 quantised) | 10GB | M2 Pro 16GB, RTX 3080 |
| 32B (Q4 quantised) | 24GB | M3 Max, RTX 4090 |
| 70B+ (Q4 quantised) | 40GB+ | Mac Studio Ultra, A100 |

Q4 quantisation cuts VRAM requirements roughly in half compared to full precision (fp16), with a modest quality reduction. For development tasks, Q4_K_M is the standard sweet spot — better quality than the smallest quantisations, lighter than fp16.

Apple Silicon Macs handle quantised models well because of the unified memory architecture — the model sits in memory shared between CPU and GPU, so a 16GB M2 Pro can run a Q4 13B model without memory pressure.

---

## Tooling for local serving

### Ollama

The standard for local model management and serving. Single command to download and run a model:

```sh
# Install
brew install ollama   # or curl -fsSL https://ollama.com/install.sh | sh on Linux

# Pull and run
ollama run qwen2.5-coder:7b
ollama run codellama:13b
ollama run deepseek-coder-v2:16b
```

Ollama exposes an OpenAI-compatible REST API at `http://localhost:11434`. Any tool that supports a custom OpenAI API endpoint can point at it — Aider, Continue.dev, and various shell scripts all work out of the box.

```sh
# The API works like OpenAI's
curl http://localhost:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model": "qwen2.5-coder:7b", "messages": [{"role": "user", "content": "Write a Go HTTP handler"}]}'
```

### LM Studio

GUI application for downloading, managing, and running models. Good for evaluation — you can pull a model, try it interactively, and decide if it's worth integrating into your workflow, all without touching the terminal.

Also exposes a local API server. Slightly higher overhead than Ollama for production use but much friendlier for exploration.

### llama.cpp

The inference engine underneath much of this ecosystem. It can run on CPU alone, so it works on servers without dedicated GPUs. CPU-only is much slower — a few tokens per second on a laptop CPU is typical for a 7B model — but it genuinely works.

For tasks where you need air-gapped inference on a machine with no GPU, llama.cpp is the path. For day-to-day development, CPU-only speed is too limiting.

---

## Connecting to your workflow

Ollama's OpenAI-compatible API is the integration point. Tools that support custom API endpoints:

**Aider** (terminal-based agentic coding):
```sh
aider --openai-api-base http://localhost:11434/v1 \
      --openai-api-key ollama \
      --model ollama/qwen2.5-coder:7b
```

**Continue.dev** (VS Code extension): supports Ollama natively as a provider. Configure it in your Continue config JSON and you have local code completion and chat in your editor.

**Direct API calls**: any script that calls `openai.ChatCompletion.create()` can point at Ollama by setting `base_url="http://localhost:11434/v1"`.

**Claude Code**: Ollama now exposes an Anthropic-compatible API, so [Claude Code can run against a local model](https://docs.ollama.com/integrations/claude-code) with `ollama launch claude`. Ollama's docs ask for a model with a 64k+ context window, which rules out small setups; on modest hardware, Aider is the more practical choice.

---

## The latency reality check

This is the tradeoff that matters most for interactive use.

These are rough figures, and they shift with quantisation, context length, and hardware. A 7B model on an M2 Pro generates roughly 15-30 tokens per second. Claude Sonnet via the API generates around 80-100 tokens per second. For a 500-token response:

- Local 7B: 17-33 seconds
- Cloud Sonnet: 5-6 seconds

For a short autocomplete (20 tokens), the difference is negligible. For a full function implementation with explanation (400-600 tokens), local is 3-6x slower.

For **batch tasks** — where you're processing files sequentially or running overnight jobs — the latency doesn't matter. You're not watching the cursor. For **interactive coding sessions**, 25-second waits per response affect your flow state.

The 32B models are slower still on the same hardware. If you need 32B-class quality for interactive use, you need serious hardware (RTX 4090 or M3 Max class).

---

## The privacy argument

Genuinely strong, not just marketing. When inference runs locally:

- Prompts and code are not sent to a model provider
- No API request logs exist on a provider's servers
- No training data contribution from your requests
- Works in air-gapped environments (no internet required after download)
- No rate limits during a crunch

That covers the model, not everything around it. An editor extension with telemetry, an agent with web or MCP tools, or a cloud-hosted model selected by mistake can still send data out. If the requirement is strict, check the whole toolchain, or work air-gapped.

For codebases containing proprietary algorithms, unreleased product code, customer data (even indirectly in test fixtures), or anything covered by an NDA, the privacy argument is real.

---

## Practical starting point

Install Ollama. Pull `qwen2.5-coder:7b`. Use it with Aider or Continue.dev for a week on a non-critical project.

```sh
brew install ollama
ollama pull qwen2.5-coder:7b
ollama serve &  # starts the API server
```

That's enough to get real-world quality data. If the output quality works for your task profile and the latency is acceptable, you have an alternative to cloud APIs for that slice of your work with no per-token cost and a much smaller privacy surface. It isn't free: you pay in hardware, electricity, and your own time keeping it running.

If you need more quality and have better hardware, move to `qwen2.5-coder:32b` or `deepseek-coder-v2:16b` and re-evaluate.

---

## Coming next

Post 6 covers the meta-question: how do you build your workflow so that switching models costs hours, not weeks? The answer involves keeping context in portable formats, storing state in standard files, and periodically testing your workflow against a second model to find the brittle spots before they matter.
