---
title: "Public Benchmarks Can Shortlist a Model for Your CRM. They Can't Pick It."
date: "2026-12-25T12:00:00+05:45"
last_modified_at: "2026-12-25T12:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Four public benchmarks come close to CRM work. Together they can take you from hundreds of models to three or four. None of them knows who promised what in your meetings."
tags: ["LLM evaluation", "benchmarks", "CRM", "summarization", "hallucination"]
cover: "/images/blog/ai/what-benchmarks-tell-you-about-a-model-for-your-crm.png"
thumb: "/images/blog/ai/what-benchmarks-tell-you-about-a-model-for-your-crm.png"
use_featured_image: true
series: choosing-a-crm-model
seriesOrder: 1
draft: true
---

I want a model for [RecapCRM](https://recapcrm.com/) that reads a meeting and returns a summary, plus the tasks: who does what, and by when. There are hundreds of models to choose from. Can published numbers settle it, without a test of my own?

They get you part of the way. AI agents helped me research and write this, and every number below links to where it came from, all read on 25 December 2026.

## Four benchmarks that come close

| Benchmark | What it tests | Useful for | Not useful for | Licence |
| --- | --- | --- | --- | --- |
| [Vectara hallucination leaderboard](https://github.com/vectara/hallucination-leaderboard) | Whether a summary says things its source doesn't support | Ruling out models that make things up | Meetings, missed points, tasks | Apache-2.0 (repository; the articles are private) |
| [CRMArena-Pro](https://github.com/SalesforceAIResearch/CRMArena) | Agents doing sales, service and quoting tasks in Salesforce | An assistant that acts in your CRM | Meeting notes | CC BY-NC 4.0, research use |
| [Salesforce LLM benchmark for CRM](https://huggingface.co/spaces/Salesforce/crm_llm_leaderboard) | Accuracy, cost, speed, and trust and safety on sales and service uses | Seeing which questions to ask | Choosing among today's models | Apache-2.0 (leaderboard app) |
| [QMSum](https://github.com/Yale-LILY/QMSum) | Answering questions about meetings with summaries | Raw material for your own testing | A ranking of current models | MIT |

## A small model can beat a famous one at sticking to the source

Vectara asks each model to summarize the same documents, then scores how often a summary states something the document doesn't support. The set holds over 7,700 articles, from news to law, and the board was [last updated on 30 November 2026](https://github.com/vectara/hallucination-leaderboard). "Rate" is the hallucination rate, where lower is better, and "Words" is the average summary length.

| Model | Rate | Words |
| --- | ---: | ---: |
| finix_s1_32b | 1.8&nbsp;% | 172.4 |
| gpt-5.4-nano | 3.1&nbsp;% | 144.4 |
| gemini-2.5-flash-lite | 3.3&nbsp;% | 95.7 |
| DeepSeek-V4.1-Flash | 4.2&nbsp;% | 108.2 |
| gemini-3.1-flash-lite-preview | 8.2&nbsp;% | 62.6 |
| GLM-5.3-Flash | 8.5&nbsp;% | 140.6 |
| claude-haiku-4-5 | 9.8&nbsp;% | 115.1 |
| claude-opus-5-5 | 9.9&nbsp;% | 192.1 |

These are selected rows. DeepSeek V4.1 Flash is sixth on the full board. Smaller or older models, such as the first three here, lead it.

The surprise for me is the order. DeepSeek V4.1 Flash, listed at [$0.30 per million input tokens and $1.20 per million output](https://artificialanalysis.ai/models/deepseek-v4-1-flash), has less than half the rate of Claude Haiku 4.5, at [$1.00 and $5.00](https://www.anthropic.com/claude-haiku-5-5), and of Claude Opus 5.5.

Read it with four limits in mind:

- **These are documents, not meetings.** A transcript has interruptions, half-sentences and several speakers.
- **A model does the marking.** Vectara scores with its own [HHEM model](https://github.com/vectara/hallucination-leaderboard), so the scores inherit its mistakes.
- **Length may matter.** A longer summary has more room for errors. That is my inference, not Vectara's claim, and it doesn't explain everything: the top row writes 172.4 words.
- **Newer models are missing.** Claude Haiku 5.5, Sonnet 5.6 and Opus 5.6 aren't listed. Nor does the board say which release of DeepSeek V4.1 Flash it tested, and there is [more than one](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017).

A summary can also score well by leaving things out. This board doesn't ask whether the important promise made it in.

### Faithful is not the same as capable

For the two open-weights models in that table, here is where they stand on general capability, using the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models) v5.1.1. It is a broad test of reasoning, coding and knowledge work, not a summary test. The scores come from hosted endpoints, at the reasoning setting shown.

[![Artificial Analysis Intelligence Index v5.1.1, read 25 December 2026: Claude Opus 5.6 Max 65, Claude Fable 5.2 Max 62, GPT-6.3 Astra Max 61, Gemini 4 Neon Xhigh 59, Claude Sonnet 5.6 Max 59, GPT-6.2 Sol Max 54, DeepSeek V4.1 Flash 1214 Max 40, Claude Haiku 5.5 Max 34, DeepSeek V4.1 Flash 1017 Max 31, GLM-5.3-Flash Max 26.](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)](/images/blog/ai/aa-intelligence-index-2026-12-25.svg)

[DeepSeek V4.1 Flash](https://artificialanalysis.ai/models/deepseek-v4-1-flash) scores 40 at Max for its 14 December release and [31 for the 17 October one](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017). Vectara's board was updated before the December release existed, so its 4.2 % can't belong to that one. [GLM-5.3-Flash](https://artificialanalysis.ai/models/glm-5-3-flash) scores 26 at Max.

On the [open-weights leaderboard](https://artificialanalysis.ai/models/open-source?openness=openness-vs-intelligence), the December DeepSeek release is second, with 552 billion total and 16 billion active parameters. GLM-5.3-Flash has 320 billion total and 18 billion active, and isn't among the models that page shows by default.

[![Open-weights models on Intelligence Index v5.1.1, read 25 December 2026, with total and active parameters: Kimi K3.1 Pro Max 43 (2.8T / 104B), DeepSeek V4.1 Flash 1214 Max 40 (552B / 16B), GLM-5.4 Max 37 (754B / 40B), Mistral 5 Flash Max 37 (422B / 24B), Amazon Ergo 35 (1.1T / 55B), Tencent Hy4 32 (774B / 50.2B), Muse Glimmer 1.5 Xhigh 31 (30B), Inkling 2 Small 28 (594B / 17B), GLM-5.3-Flash Max 26 (320B / 18B, from its model page), Qwen4-35B-A3B Xhigh 24 (35B / 3B), Beam 1.0 15 (501B / 23B), Nemotron 3.5 Super VL 13 (120B / 12B).](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)](/images/blog/ai/aa-open-weights-index-2026-12-25.svg)

## Agents in a CRM still miss a lot

[CRMArena-Pro](https://arxiv.org/html/2505.18878v1), from Salesforce AI Research, puts an agent in a Salesforce setup filled with synthetic data and gives it nineteen kinds of task. In the paper's May 2025 version, leading agents succeeded about 58 % of the time when the task took one turn, and about 35 % when it took a back-and-forth conversation. Those figures describe the models of that time, such as OpenAI's o1 and Gemini 2.5 Pro.

This is evidence about an assistant that looks things up and changes records, not about meeting notes.

I found no current ranking. The [Hugging Face leaderboard](https://huggingface.co/spaces/Salesforce/CRMArena-Leaderboard) covers the earlier CRMArena, not the Pro version, and was last changed in February 2025. The [code](https://github.com/SalesforceAIResearch/CRMArena) is CC BY-NC 4.0 and says it is for research, not commercial use.

## The CRM benchmark has not kept up

Salesforce [announced a generative AI benchmark for CRM](https://www.salesforce.com/news/stories/crm-benchmark/) in June 2024. It is the closest in subject: it includes sales call summaries and updating CRM records, and it combines automated marking with human evaluation.

Its [public leaderboard](https://huggingface.co/spaces/Salesforce/crm_llm_leaderboard) was last changed on 10 July 2024. The models on it include GPT4-o, Claude 3 Opus and LLaMA 3, so it can't help you choose today. It is still a good checklist: accuracy split into factuality, completeness, conciseness and instruction-following, then cost, speed and safety.

## Real meetings, but no scoreboard

[QMSum](https://github.com/Yale-LILY/QMSum) has 1,808 question-and-summary pairs over 232 meetings, from academic, product and committee settings. Its repository was last changed in August 2023. It is data to test with, not a ranking of this month's models.

One thing to know before you call these real meetings: part of it comes from the AMI corpus, where [around two-thirds of the data was role-played](https://groups.inf.ed.ac.uk/ami/corpus/) by people acting as a design team.

## You can't hand the marking to a model and walk away

If you test summaries yourself, someone has to mark them. Two studies show why that is harder than it looks.

A [2024 preprint on evaluating meeting summaries](https://arxiv.org/pdf/2409.10883) checked how well GPT-4o spots factual errors. Against human judgments, the summary-level Pearson correlation was 0.38 on a news dataset and 0.11 on the authors' internal Zoom meetings, where 1 would be perfect agreement. It says nothing about newer judge models.

[Another study](https://arxiv.org/html/2404.11124v2) compared common automatic measures with human annotations of meeting summaries. Many either did not react to errors or did not reflect how much the error hurt. Its authors still see a well-instructed model as a promising marker.

So check facts you can check mechanically, such as whether the owner and date match, and read a sample yourself.

## Launch pages answer the vendor's question

Companies choose what they publish. Take Anthropic's [Claude Haiku 5.5 launch page](https://www.anthropic.com/claude-haiku-5-5), dated 7 October 2026. It names summaries as a job the model handles reliably, and its benchmark table covers knowledge work, computer use, reasoning, coding and charts. I saw no summary-accuracy row in it.

That isn't a trick. The page links a system card and quotes customers who ran their own tests, including HubSpot on CRM tasks. Those customers did the thing you need to do.

## Who promised what, and by when

This is the job I care about, and I did not find a public benchmark that ranks current models on it. One may exist. A board that measures unsupported claims in article summaries won't tell you whether a model gave Friday's task to the wrong person.

## From hundreds to three or four

1. **Cut by your constraints first.** Where may the data go, what can you spend per meeting, and do you need open weights?
2. **Set a capability floor.** Use a broad index and drop what is clearly too weak, or far more than you need.
3. **Check faithfulness.** Look up the survivors on Vectara, with the date, the summary length and the answer rate. A model that often declines to answer can look safer than it is.
4. **If it will act in your CRM**, read CRMArena-Pro for the kinds of task that fail.
5. **Keep three or four**, including one cheap one you expect to lose.

Then run those on your own material, with your own prompts. Write a few meetings where you already know the right tasks, owners and dates, and count what each model gets wrong. No public benchmark uses your transcripts, your prompts or your idea of a good answer, so that last step is yours.

## Further reading

- [Vectara hallucination leaderboard](https://github.com/vectara/hallucination-leaderboard)
- [CRMArena-Pro paper](https://arxiv.org/html/2505.18878v1)
- [Salesforce's CRM benchmark announcement](https://www.salesforce.com/news/stories/crm-benchmark/)
- [QMSum dataset](https://github.com/Yale-LILY/QMSum)
- [CREAM: evaluating meeting summaries](https://arxiv.org/pdf/2409.10883)
- [What automatic metrics miss in meeting summaries](https://arxiv.org/html/2404.11124v2)
