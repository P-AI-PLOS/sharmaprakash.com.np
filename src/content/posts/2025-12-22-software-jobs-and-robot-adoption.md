---
title: "What Software Engineering Jobs Can and Cannot Tell Us About Robots"
date: "2025-12-22T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "AI", "software engineering", "jobs", "labour market", "home robots"]
excerpt: "Software was the first profession AI reached at scale. Here is what the employment studies show, where they disagree, and which parts of the pattern could carry over to robots in physical work."
series: home-robots
seriesOrder: 7
use_featured_image: false
draft: false
comments: true
share: true
---

Software was the first profession that generative AI reached at scale. I build software and I use coding agents every day, so I have watched that change from the inside. I wrote up one week of it in [Same Model, Five Times the Tokens](/ai/same-task-five-agent-harnesses/). The rest of this series is about robots that do physical work at home. The obvious question is whether software is a preview. If AI changed who gets hired to write code within three years, will robots change physical work on the same timetable?

My short answer is no, not on the same timetable. Some of the pattern does carry over, though. This post is an analysis with stated limits, not a forecast. Every figure comes from the study that produced it, and the evidence is still contested.

## What the data shows

Several research groups looked at the same question with different data. Here is what each one measured, in its own words.

| Study (date) | Data | What it measured | Headline figure |
|---|---|---|---|
| [Brynjolfsson, Chandar and Chen, Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/news/canariesaug26/) (revised 12 August 2026) | ADP payroll records | Workers aged 22–25 in the most AI-exposed occupations, against peers in less-exposed jobs | About **19% below** where they would be had they kept pace |
| Same paper, levels | ADP payroll | Raw change, November 2022 to June 2026 | Ages 22–25: most-exposed quintiles **−11%**, least-exposed **+10%** |
| [Stanford AI Index 2026](https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report) (13 April 2026) | Draws on the payroll research | Software developers aged 22–25 | "Plummeted **nearly 20%** since 2024, even as their older colleagues' headcount grows" |
| [Westby, Modestino and Cheng, IZA DP 18723](https://www.iza.org/en/publications/dp/18723) (June 2026) | Lightcast job postings | Junior (≤3 years' experience) against senior software developer vacancies after ChatGPT | **14–15%** relative decline |
| [Hosseini and Lichtinger, Harvard](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5425555) (version of 6 May 2026) | Résumés of ~66 million workers at 280,000+ US firms | Junior employment at firms that started hiring "GenAI integrators", against non-adopters | About **9%** lower after six quarters; senior employment showed "no sign of a break in trend" |
| [Indeed Hiring Lab](https://hiringlab.indeed.com/2026/11/12/2026-q3-us-tech-labor-market-update/) (12 November 2026) | Indeed job postings | US software development postings | **+23.8%** year on year to 23 October 2026, but still **19.2% below** February 2020 |

These numbers do not all measure the same thing. Some count people in jobs, some count job adverts, and they use different baselines. They do point the same way: fewer young people are getting the first rung, while experienced engineers are holding steady or growing.

The Stanford team's own trajectory shows the gap widening: "the shortfall was 15% at the July 2025 data vintage and is 19% as of June 2026." The Harvard paper adds a mechanism. The decline "is driven primarily by slower hiring rather than increased separations". Companies hired fewer juniors; they did not fire many. The IZA paper finds the same in job adverts: employers asked for more experience under the same job titles.

> [!NOTE]
> **A term used below.** An occupation is "AI-exposed" when a large share of its tasks could in principle be done or sped up by a language model. Researchers score this from task descriptions, not from observed use, so exposure is not the same thing as replacement.

## What is disputed

The opposing evidence deserves the same care, and the authors themselves supply some of it.

The Stanford team writes: "These are descriptive patterns, not causal estimates of the effect of AI." It also says the gap "shrink[s] when we account for education" and is "larger in the ADP analysis sample than in national survey benchmarks." An earlier note from the same lab gave 13% for the July 2025 data; the August 2026 page gives 15% for that vintage. Neither page explains the difference, so I quote both.

[LinkedIn's February 2026 software-engineer report](https://economicgraph.linkedin.com/content/dam/me/economicgraph/en-us/PDF/us-software-engineer-talent-landscape-2026.pdf) reads its own hiring data differently. Entry-level software hiring has tracked overall software hiring, which tracked the whole tech sector. Its authors write that this "suggests the slowdown is driven mainly by macroeconomic forces, not a disproportionate impact from AI on entry-level SWE roles," and that "changes in real interest rates account for most of the variation in SWE hiring over the past decade." They add a caveat in the other direction: "it remains unclear whether AI or AI anticipation is inhibiting a recovery."

The [Yale Budget Lab](https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs) (1 October 2025) looked at the whole US labour market rather than one occupation. It found that "the broader labor market has not experienced a discernible disruption since ChatGPT's release 33 months ago," and that measures of AI exposure, automation and augmentation "show no sign of being related to changes in employment or unemployment." It also warns that its method looks for economy-wide change, not a fire in one room.

The Stanford team answered the interest-rate argument directly in a [February 2026 note](https://digitaleconomy.stanford.edu/news/canaries-interest-rates-and-timinga-more-on-recent-drivers-of-employment-changes-for-young-workers). It found that "more AI-exposed jobs are actually _less_ exposed to interest rates on average," and concluded that rates are not "a good explanation" for the decline. The 2021–22 hiring peak still sits underneath every one of these baselines. Software hiring in LinkedIn's chart roughly doubled into early 2022 and then fell back, so any comparison that starts near the peak will show a fall.

My reading: the junior squeeze in software is real. How much of it is AI and how much is the end of cheap money is not settled. Both camps agree that young workers moved first.

## Why software went first

Software had three conditions that almost no other kind of work has.

**The training data already existed.** Decades of public code, issues, documentation and answered questions sat on the open internet in plain text. Models learned to write code from the same material people learned from.

**The output can be checked by a machine.** A compiler rejects broken code, a test suite reports failures, and a linter flags style. An agent can try, fail, read the error and try again many times a minute without a human. That loop is why coding agents improved quickly.

**Shipping costs almost nothing.** A change goes out as a file over the network. If it is wrong, you revert it. Nobody manufactures anything.

Anthropic's own usage data shows how far the first two conditions go. In its [April 2025 analysis](https://www.anthropic.com/research/impact-software-development) of 500,000 coding conversations, 79% of Claude Code conversations were classed as "automation" (the AI doing the task) rather than "augmentation" (the AI helping a person do it), against 49% on the Claude.ai chat interface. The [June 2026 Economic Index report](https://www.anthropic.com/research/economic-index-june-2026-report) found computer and mathematical workers were "roughly 30% of survey respondents—comparable to their share of Claude usage, but far above their 4% share of US employment." The group that was easiest to automate was also the group using AI the most.

## Why robots differ on each point

Take the same three conditions and apply them to a robot clearing a table in a flat.

| Condition | Software | A household robot |
|---|---|---|
| Training data | Decades of public code and text | No equivalent archive of physical actions; it has to be recorded, mostly by teleoperation (a person steering the robot remotely). See [Part 6](/robotics/robot-training-data/). |
| Automatic checking | Compiler, tests, CI | No test suite for a kitchen. Success is judged by a person or by a model that can itself be wrong. |
| Cost of a mistake | Revert the commit | A broken glass, a scratched floor, or an injury. |
| Cost to ship | Near zero per copy | Every unit is motors, batteries and frames that someone must build, deliver and repair. |
| Iteration speed | Thousands of attempts a minute in a sandbox | Real-time, one robot at a time, unless the work moves to simulation, which has its own gap to reality. |

Every row that made software fast is a row where robots are slow. That is the main reason I don't think three years of software jobs tells us the timetable for physical work. The learning methods transfer, as [Part 4](/robotics/robot-learning-ai-shift/) explains. The conditions that made them pay off quickly do not.

> [!IMPORTANT]
> The difference is in the work, not the intelligence. A model that writes a correct function can still fail to pick up a wet sponge. Part 8 returns to this through Moravec's paradox.

## What does carry over

Three patterns from software seem likely to repeat in physical work, because they come from how firms adopt tools rather than from the tools themselves.

### Juniors are affected before seniors

In every study above, the effect appeared first in hiring for entry-level roles. Firms stop opening the bottom rung before they change anything else. In physical work, the closest equivalents are tasks given to new or temporary staff: sorting, fetching, simple cleaning, and moving stock in warehouses. Those are also the tasks robot companies pick first, because they are repetitive and easy to define.

### Tasks change before jobs disappear

The IZA paper found employers kept the same job titles and changed what they asked for. "Rising experience requirements were driven primarily by employers asking for more experience within the same job titles." The job survived with a different set of tasks. Robots already followed this pattern in factories and warehouses. The machine takes one task inside a job, and the person moves to the next one.

### Supervision becomes the work

Working with coding agents already looks like this: write a precise task, review what the agent did, and decide whether to accept it. The home-robot companies in [Part 5](/robotics/why-home-robot-startups-teleoperate/) show the physical version. Their robots are supervised, and often driven, by remote operators. In both cases the person watching the machine is doing paid, skilled work.

## What you can and cannot predict from this

**What you can reasonably expect:**

- When robots become useful in a kind of physical work, the first visible effect will probably be on hiring for entry-level roles in that work, not on layoffs.
- The work that remains will lean towards supervising, correcting and recovering from the machine's mistakes.
- Arguments over cause will be as messy as they are for software, because interest rates, demand and labour supply will move at the same time.

**What you cannot reasonably claim:**

- A date. Software had its data, its test harness and free distribution before the models arrived. Robots have none of the three yet.
- A size. The software studies disagree on how much of an effect AI had, even with payroll data for millions of workers. There is nothing comparable yet for robots in homes.
- That the software timeline is a lower bound. It could be, but the evidence here doesn't show it.

One practical point follows. In software, people who learned to direct and check the tools did better than people who ignored them. Anyone building a home robot should expect to spend most of the effort on the same things: recording demonstrations, checking what it learned, and deciding what it is allowed to do on its own.

## Go deeper

**Primary studies**
- [Canaries in the Coal Mine? (revised August 2026)](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine) — Brynjolfsson, Chandar and Chen; the [monthly dashboard](https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/) keeps the figures current
- [Generative AI as Seniority-Biased Technological Change](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5425555) — Hosseini and Lichtinger
- [Generative AI and the Redefinition of Entry-Level Software Work](https://docs.iza.org/dp18723.pdf) — IZA DP 18723
- [U.S. Software Engineer Talent Landscape, February 2026](https://economicgraph.linkedin.com/content/dam/me/economicgraph/en-us/PDF/us-software-engineer-talent-landscape-2026.pdf) — LinkedIn Economic Graph
- [Evaluating the Impact of AI on the Labor Market](https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs) — Yale Budget Lab
- [Anthropic Economic Index](https://www.anthropic.com/economic-index) — usage data by task and occupation

**In this series**
- [Part 3: Open-source household robots you can build](/robotics/open-source-household-robots-bom/)
- [Part 4: Why robots started learning chores](/robotics/robot-learning-ai-shift/)
- [Part 6: The data problem in robotics](/robotics/robot-training-data/)
- [Part 8: Household robots in the next ten years](/robotics/future-of-household-robots/)
