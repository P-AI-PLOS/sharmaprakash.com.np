---
title: "Why Home-Robot Startups Still Use Remote Control"
date: "2025-12-15T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "teleoperation", "1X NEO", "Figure", "Sunday Robotics", "China", "privacy", "home robots"]
excerpt: "The $20,000 home robot you can pre-order comes with a remote human operator. Here is why, who does the work, where these companies are, and what it means to let a stranger's camera into your home."
series: home-robots
seriesOrder: 5
use_featured_image: false
draft: false
comments: true
share: true
---

In October 2025 a startup called 1X put a humanoid robot up for pre-order for American homes. It walks, it is soft to the touch, and for chores it has not learned yet, a person in an office somewhere can drive it through your flat. That last part is not a hidden flaw. It is on the order page.

[Part 4](/robotics/robot-learning-ai-shift/) showed that robots now learn chores from demonstrations, and that they still fail in rooms they have not seen. This post is about how companies sell robots anyway, given that limit. Facts are as of 29 November 2026.

## What "teleoperated" means in a product you can order

*Teleoperation* means a person controls the robot in real time from somewhere else, seeing through its cameras. In a lab it is how demonstrations are recorded. In a product it means something more personal.

1X's [order page](https://www.1x.tech/order) lists NEO at **$20,000** to buy or **$499 a month** on subscription, with a $200 refundable deposit and "US deliveries start 2026". The [NEO page](https://www.1x.tech/neo) describes **Scheduled Expert Mode**: for chores NEO does not know yet, you book a 1X Expert to guide it, which "helps NEO learn while the job gets done."

<iframe src="https://www.youtube-nocookie.com/embed/LTYMWadOW7c?controls=1" title="1X: NEO The Home Robot | Order Today" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>

*1X's NEO launch video, embedded from the [NEO product page](https://www.1x.tech/neo). Credit: 1X Technologies.*

When the Wall Street Journal's Joanna Stern tried NEO before launch, the reports of her review (I could only read secondhand summaries, such as [Daring Fireball's](https://daringfireball.net/linked/2025/10/31/stern-1x-neo), not the WSJ original) say the chores she saw were teleoperated. A water bottle took over a minute, and loading a few dishes took more than five. 1X's chief executive, Bernt Børnich, is quoted in the same coverage saying NEO would do most things autonomously in 2026. As of the end of November 2026 I could not find a primary source confirming that customer deliveries have started.

> [!NOTE]
> Teleoperation is not cheating if the company says so, and 1X does. The question is whether you want what you are actually buying: a robot plus a remote worker, for now.

## Three reasons to keep a human on the other end

**1. The robot cannot do the task alone yet.** Everything in Part 4 still applies. A policy that clears your kitchen nine times out of ten fails the tenth time in a way that breaks a glass. A human operator covers the gap.

**2. A remote operator makes a working product today.** A robot that works only with help still does the dishes. Selling it now brings revenue, customers, and real homes to test in years before full autonomy arrives.

**3. Every operated hour is training data.** This is the one that explains the business. An operator driving a robot through a real home is recording exactly the demonstrations Part 4 says a policy needs, in exactly the messy setting where lab data runs out. 1X's "learn while the job gets done" says it directly. Børnich, as quoted in the WSJ coverage: "If we don't have your data, we can't make the product better."

## The job behind it

Someone does this work for an hourly wage. Job listings collected in 2026 give a picture, though I could not read every listing on the companies' own careers pages:

| Company | Role (from listing) | Pay | Source |
|---|---|---|---|
| 1X | Data-collection operator, San Carlos, swing shift | $28–36/hr | Job-board listing, 2026 (1X's own careers site no longer hosts it) |
| 1X | Operator, Palo Alto | $25–34/hr | Job-board listing, 2026 |
| Figure | Operator, San Jose | $28/hr (morning), $30/hr (night) | [Figure's Greenhouse board](https://job-boards.greenhouse.io/figureai) |
| Figure | Robot pilot / teleoperation gear roles | $35–45/hr | Figure's Greenhouse board |

These are ordinary skilled-hourly wages for the Bay Area. They also put a floor on what teleoperated data costs, which comes back in [Part 6](/robotics/robot-training-data/).

## Not every company bets on teleoperation

The firms disagree about where the data should come from, and that disagreement is the most interesting thing in the industry right now.

| Company | Where (as best I can verify) | Home-robot data approach, in their words |
|---|---|---|
| [1X](https://www.1x.tech/neo) | Job postings in Palo Alto, San Carlos, Sunnyvale (HQ not stated on its site) | Remote Experts operate NEO; the robot learns from it |
| [Figure](https://www.figure.ai/news/project-go-big) | Job postings in San Jose | **Project Go-Big:** trained its Helix model to navigate from "100% egocentric human video", with video captured in homes owned by partner [Brookfield](https://www.figure.ai/news/figure-announces-strategic-partnership-with-brookfield), which owns more than 100,000 homes |
| [Sunday](https://www.globenewswire.com/news-release/2025/11/19/3191274/0/en/Sunday-Launches-Memo-the-Robot-That-Actually-Learns-Your-Home.html) | Mountain View | Launched the Memo robot on 19 Nov 2025; says it trains on data from a **Skill Capture Glove** worn by people in more than 500 homes, without teleoperation |
| [Physical Intelligence](https://arxiv.org/abs/2410.24164) | San Francisco (per press, not its own site) | General models (π0 and successors) trained on teleoperated data from many robot types; it sells the brain, not the robot |

Sunday's founders, Tony Zhao and Cheng Chi, wrote ACT and Diffusion Policy, the methods behind Part 4. Their bet is that a glove a person wears while doing chores normally collects demonstrations more cheaply than driving a robot. Figure is betting on plain video of people. 1X is betting that the customer's own home is the best place to collect data. Part 6 compares the four kinds of data properly.

## Is this a Bay Area story?

The usual answer is yes: the capital is there, and so are the labs the founders came from and the engineers they hire. The evidence supports a narrower claim.

**What it supports.** The four US companies above all sit on the stretch between San Francisco and San Jose. The research they build on comes from nearby labs too: ALOHA and Mobile ALOHA came out of Stanford, and their lead author, Tony Zhao, went on to co-found Sunday. The pay table above is Bay Area pay. For *American* home-robot startups selling into homes, Silicon Valley is the centre.

**What it does not support.** It is not where most humanoid robots are made, or where the largest robot-data operations are.

- **Shipments.** Xinhua, as carried by [People's Daily on 22 Sep 2026](https://en.people.cn/n3/2026/0922/c90000-20502530.html), reported that China shipped 14,400 humanoid robots in 2025, with most training grounds in the Yangtze River Delta, Beijing–Tianjin–Hebei and the Pearl River Delta.
- **State-backed data centres.** Beijing's municipal government announced a 3,000 m² humanoid data training centre at Shougang Park [in April 2025](https://english.beijing.gov.cn/latest/news/202504/t20250416_4066130.html), and in [October 2025](https://english.beijing.gov.cn/latest/news/202510/t20251009_4216190.html) what it called China's largest, with 16 scenarios including smart-home and elderly-care settings and more than 6 million data points a year. People's Daily [reported in April 2026](https://en.people.cn/n3/2026/0428/c90000-20451334.html) that 100 robots began training there in October 2025, collecting about four hours of data each per day. A [March 2026 report](https://en.people.cn/n3/2026/0316/c90000-20436454.html) said such facilities have "mushroomed" across the country. I could not find an official count of them.
- **Teleoperation at factory scale.** [China Daily reported in October 2025](https://global.chinadaily.com.cn/a/202510/10/WS68e868f4a310f735438b42d1_2.html) that hundreds of data collectors at AgiBot's 4,000 m² Shanghai facility teach robots chores through VR headsets. AgiBot's open [AgiBot World](https://arxiv.org/abs/2503.06669) dataset has over a million trajectories across 217 tasks.
- **Price.** Unitree lists its [R1 humanoid](https://www.unitree.com/R1) at $5,900 (R1 AIR at $4,900), before tax and shipping, as of November 2026. That is about a quarter of NEO's price.

So: the US home-robot *startups* are concentrated in the Bay Area. Robot hardware, and teleoperated data collection done like a factory shift, are at least as concentrated in China, where governments build the collection centres. The two places are making the same bet, that teleoperated data leads to autonomy. They organise it differently: private startups collect in customers' homes in the US, and state-backed training halls collect in mock-up homes in China.

## A stranger operating a camera in your home

The privacy question is the one most people ask first, and it deserves a fair answer from both sides.

**The concern.** A remote operator sees what the robot's cameras see: your rooms, your family, your post on the table. The footage is also training data, by design, so it is stored and used, not just streamed. Reviewers raised this after the NEO launch ([Yahoo Tech](https://tech.yahoo.com/home/articles/20-000-robot-lets-remote-152000925.html)). Ideas like blurring faces, no-go zones and approving each session were reported in press coverage. I could not find them stated on 1X's own pages, where the FAQ entry "How will 1X use my data?" was not readable when I checked.

**The case for it.** Expert Mode is *scheduled*, not always on, and you know when it is happening. People already let cleaners, plumbers and carers into their homes and trust them. A remote operator sees less than a cleaner in the room does. And without data from real homes, the robot does not get good enough to stop needing the operator. That is the trade 1X is offering openly.

**What to ask before letting one in.** A written data policy covering retention, who can view recordings, and whether they train shared models. Session approval on your phone. Physical camera shutters. And the option to buy the robot without the data deal, even at a higher price. It is also an argument for open source: the cameras on a robot you build from [Part 3](/robotics/open-source-household-robots-bom/) stream to your own machine and nowhere else.

## The bet

Every company here is betting the same thing in a different form: **deployment produces data, and data produces autonomy.** Operate the robot in real homes, record what the operator does, train on it, and need the operator less each month. Whether that loop closes, and how fast, nobody can show yet; the public evidence is demos, papers and quoted promises. [Part 6](/robotics/robot-training-data/) looks at the data itself: what each source costs, how much exists, and which kinds carry over to a real robot.

## Go deeper

- **1X NEO:** [product page](https://www.1x.tech/neo) · [order terms](https://www.1x.tech/order)
- **Figure:** [Project Go-Big](https://www.figure.ai/news/project-go-big) · [Brookfield partnership](https://www.figure.ai/news/figure-announces-strategic-partnership-with-brookfield)
- **Sunday:** [Memo launch release](https://www.globenewswire.com/news-release/2025/11/19/3191274/0/en/Sunday-Launches-Memo-the-Robot-That-Actually-Learns-Your-Home.html)
- **China:** [AgiBot World dataset paper](https://arxiv.org/abs/2503.06669) · [Beijing training centre](https://english.beijing.gov.cn/latest/news/202510/t20251009_4216190.html) · [Unitree R1](https://www.unitree.com/R1)
- **Build a teleoperation rig yourself:** [GELLO](https://wuphilipp.github.io/gello_site/), a hand-moved copy of a robot arm whose parts cost "less than $300" · [Mobile ALOHA](https://mobile-aloha.github.io/) whole-body teleoperation · the LeRobot leader arm in [Part 3](/robotics/open-source-household-robots-bom/)
