---
title: "The Data Problem in Robotics: Teleoperation, Human Video and Simulation"
date: "2025-12-18T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "robot training data", "Open X-Embodiment", "DROID", "UMI", "LeRobot", "simulation"]
excerpt: "Language models had the internet. Robots have no archive of actions, so every lab builds its own. A comparison of the four ways to get robot data, and the open datasets you can use today."
series: home-robots
seriesOrder: 6
use_featured_image: false
draft: false
comments: true
share: true
---

A language model learns from trillions of words people had already written. Nobody wrote down, at scale, the joint angles of a hand loading a dishwasher. That is the whole problem in one sentence, and it explains the behaviour of the companies in [Part 5](/robotics/why-home-robot-startups-teleoperate/).

[Part 4](/robotics/robot-learning-ai-shift/) showed that robots learn chores by imitating demonstrations, and that one big model trained on lots of mixed data beats many small ones. This post asks where that data comes from. There are four answers, each with a different cost and a different catch. Figures are as of 29 November 2026.

## What "robot data" actually is

One unit of robot training data is an **episode** (papers also say *trajectory* or *demonstration*): a recording of one attempt at one task. At each time step it stores:

- **Observations:** camera frames, usually one or two fixed cameras plus one on the wrist.
- **State:** the robot's own joint positions (its *proprioception*).
- **Actions:** what the robot was commanded to do next.
- Often a **language instruction**, like "put the cup in the sink."

The *actions* are the hard part. Video of the world is everywhere. Video paired with the exact motor commands that produced it barely exists outside robotics labs. A dataset of a given *embodiment* (one particular robot body) does not transfer directly to another, because a different arm needs different commands for the same motion.

## Source 1: teleoperation

A person drives the robot and the robot records everything. This is how ALOHA, Mobile ALOHA and almost every dataset below were made.

**Strength:** the data is from the real robot, in the real format, so there is no gap to close. **Weakness:** it needs a robot and a person for every hour, and it moves at the speed of a careful human.

The cost range commonly quoted for teleoperation, $28–60 per operator hour, comes from vendor blogs, and I could not find a primary source for it. What I can verify: operator job listings at 1X and Figure pay roughly $25–45 an hour in 2026 (see Part 5), and that is labour alone. The hardware comes on top: ALOHA's [project page](https://tonyzhaozh.github.io/aloha/) puts a full station at about $20k. A [November 2026 paper](https://arxiv.org/abs/2611.05320) quotes far higher figures, about $117 for teleoperation in China and about $290 for labour alone in North America, but its abstract does not say per what unit, so I would not lean on those numbers.

The cheapest teleoperation hardware is a *leader arm*: a scaled copy of the robot arm that you move by hand while the real one follows. [GELLO](https://wuphilipp.github.io/gello_site/) says its parts cost "less than $300." The SO-101 leader arm in [Part 3](/robotics/open-source-household-robots-bom/) works the same way.

## Source 2: human video

Film people doing chores, usually from a head-mounted camera (*egocentric* video), and teach the robot from that. There is a lot more of it, and it costs a fraction of robot time. The catch is that a human hand is not a gripper, and video has no motor commands in it. Each paper below is an attempt to bridge that gap, and the results have improved quickly.

<div style="overflow-x:auto">

| Paper | Date | Claim (from the abstract) |
|---|---|---|
| [Ego4D](https://arxiv.org/abs/2110.07058) | Oct 2021 | 3,670 hours of everyday egocentric video from 931 people in 74 locations. Not made for robots, but the reference point for scale. |
| [EgoMimic](https://arxiv.org/abs/2410.24221) | Oct 2024 | Project Aria glasses plus a low-cost two-armed robot. One extra hour of human hand data is "significantly more valuable" than one extra hour of robot data. |
| [EgoScale](https://arxiv.org/abs/2602.16710) | Feb 2026 | 20,854 hours of action-labelled egocentric video, more than 20× earlier efforts. Pretraining on it raised success by 54% on average on a 22-joint robot hand, and improved log-linearly with more data. |
| [HumanEgo](https://arxiv.org/abs/2605.24934) | May 2026 | 30 minutes of human video per task gave 92.5% average success across four tasks (75% with 15 minutes), 41% better than the same time spent on robot teleoperation. |
| [HumanScale](https://arxiv.org/abs/2606.20521) | Jun 2026 | With the same amount of pretraining data, egocentric human video beat real robot data: 24% lower validation loss, and success 52.5% higher on familiar tasks and 90% higher on unfamiliar ones. |

</div>

These are claims from their own authors, on their own tasks. Still, three groups reporting in 2026 that human video can match or beat robot data hour for hour is a real change from 2023, when the default assumption was that it could not. It is also the bet Figure made publicly with [Project Go-Big](https://www.figure.ai/news/project-go-big), which trained navigation on "100% egocentric human video".

## Source 3: handheld rigs

A middle path: give a person a gripper-shaped tool with a camera on it, and record them using it. The data looks like robot data, because the tool *is* the robot's hand, and no robot is needed to collect it.

The best-known open design is **UMI**, the [Universal Manipulation Interface](https://umi-gripper.github.io/) from Cheng Chi and colleagues ([paper](https://arxiv.org/abs/2402.10329), February 2024). It is a 3D-printed handheld gripper with a camera. People collected demonstrations in ordinary places, and the trained policies ran on UR5 and Franka arms, on tasks including tossing objects, folding cloth and washing dishes. The project publishes the hardware guide and assembly videos:

<iframe src="https://www.youtube-nocookie.com/embed/x3ko0v_xwpg?controls=1" title="UMI: Universal Manipulation Interface assembly tutorial" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>

*UMI gripper assembly tutorial, linked from the [UMI project page](https://umi-gripper.github.io/). Credit: the UMI authors. The project page also shows the rig in use for data collection in the wild.*

The catch is the reverse of human video. The gripper matches the robot, but a person carrying it moves differently from an arm bolted to a table, and the robot needs to reach what the person reached. Sunday's glove, from Part 5, is a commercial version of the same idea: Sunday says it trains on glove data from more than 500 homes, with no teleoperation.

## Source 4: simulation and synthetic data

Run the robot in a physics simulator, or take a few real demonstrations and generate many variations of them automatically.

- [MimicGen](https://arxiv.org/abs/2310.17596) (2023) turned about 200 human demonstrations into more than 50,000 across 18 tasks by re-placing objects and replaying adapted motions.
- [DexMimicGen](https://arxiv.org/abs/2410.24185) (2024) did the same for two-handed dexterous robots: 21,000 demonstrations from 60.
- NVIDIA trained [GR00T N1](https://arxiv.org/abs/2503.14734) on a mix of real robot data, human video and synthetic data.

Simulation is cheap and unlimited, and it is the safest way to practise dangerous moves. The gap is physics: cloth, liquids, crumbs and soft food are hard to simulate well, and those are most of the chores in a home. The usual name for it is the **sim-to-real gap**.

## The four sources side by side

| | Teleoperation | Human video | Handheld rig | Simulation / synthetic |
|---|---|---|---|---|
| **What you need** | Robot + operator | Camera on a person | 3D-printed gripper with camera | GPU, simulator, a few real demos |
| **Cost per hour** | Highest: operator pay (≈$25–45/hr in 2026 listings) plus a robot (≈$20k for ALOHA) | Lowest per hour | Low: printed parts plus a camera | Compute only once set up |
| **Scale reached** | DROID: 350 hours; Open X-Embodiment: 1M+ episodes, pooled from 60 datasets | EgoScale: 20,854 hours | Sunday: 500+ homes (company claim) | MimicGen: 50k+ demos from ~200 |
| **Gap to a real robot** | None: same robot | Large: hand ≠ gripper, no motor commands | Medium: right gripper, wrong body | Physics, especially cloth and liquids |
| **Who bets on it** | 1X, AgiBot, most labs | Figure (Go-Big), EgoScale/HumanScale authors | Sunday, UMI | NVIDIA |

## Open datasets you can use today

You do not have to collect everything yourself. Three open sources matter most.

**[Open X-Embodiment](https://robotics-transformer-x.github.io/)** ([paper](https://arxiv.org/abs/2310.08864), October 2023) pooled existing datasets from many labs into one format. The paper's abstract counts 22 robot types, 21 institutions and 527 skills. The project page adds the headline figure: over 1 million real robot trajectories, from 60 datasets contributed by 34 labs. OpenVLA, from Part 4, was trained on 970k of these.

**[DROID](https://droid-dataset.github.io/)** ([paper](https://arxiv.org/abs/2403.12945), March 2024) went the other way: one robot setup, collected deliberately for variety. 50 collectors spent 12 months across North America, Asia and Europe recording 76k trajectories, about 350 hours, in 564 scenes. The abstract counts 84 tasks (the project page says 86). Every station is the same Franka Panda arm on a portable desk with three cameras, teleoperated with a Quest 2 VR headset. Physical Intelligence publishes a π0 fine-tuned on it in [openpi](https://github.com/Physical-Intelligence/openpi).

**The [LeRobot hub](https://huggingface.co/datasets?other=LeRobot)** on Hugging Face listed 87,957 datasets under the LeRobot tag on 29 November 2026. Most are small, made by hobbyists with SO-100/101 arms, and of uneven quality. They all use the [LeRobotDataset format](https://huggingface.co/docs/lerobot/lerobot-dataset-v3) (Parquet plus MP4 video), so they load with one line of code. SmolVLA was pretrained on 487 of them.

> [!TIP]
> Size is not quality. A 10-episode dataset recorded in one light condition teaches less than its file count suggests. LeRobot's own guide asks for at least 50 episodes, 10 per location.

China is building on the same scale: AgiBot's [AgiBot World](https://arxiv.org/abs/2503.06669) reports more than a million trajectories across 217 tasks, released under a non-commercial licence.

## What a home builder contributes

This is where a hobbyist matters. Big labs have plenty of data from labs and offices. They have little from small flats outside the US, Europe and China, with their own layouts and utensils. Every home is a new distribution, and that is exactly the variety Part 4 says policies lack.

A home builder can:

1. Record demonstrations of one chore with a leader arm, spread across rooms and times of day.
2. Add a few minutes of head-mounted human video of the same chore, now that the 2026 papers suggest it helps.
3. Train locally on a home GPU.
4. Publish the dataset to the LeRobot hub in the standard format, with faces and anything private cut out, so someone else's model learns what your kitchen looks like.

Step 4 is the open-source version of the bet in Part 5: deployment produces data. The difference is who keeps it.

[Part 7](/robotics/software-jobs-and-robot-adoption/) steps back from robots and asks what the last three years of software-engineering jobs can, and cannot, tell us about how quickly this lands.

## Build it / go deeper

- **Teleoperation rigs:** [ALOHA](https://tonyzhaozh.github.io/aloha/) · [GELLO](https://wuphilipp.github.io/gello_site/) (parts under $300) · [DROID hardware setup](https://droid-dataset.github.io/) · LeRobot leader arms in [Part 3](/robotics/open-source-household-robots-bom/)
- **Handheld rig:** [UMI project page](https://umi-gripper.github.io/) · [code](https://github.com/real-stanford/universal_manipulation_interface) · [hardware guide](https://docs.google.com/document/d/1TPYwV9sNVPAi0ZlAupDMkXZ4CA1hsZx7YDMSmcEy6EU/edit)
- **Datasets:** [Open X-Embodiment](https://robotics-transformer-x.github.io/) · [DROID](https://droid-dataset.github.io/) · [LeRobot hub](https://huggingface.co/datasets?other=LeRobot) · [AgiBot World paper](https://arxiv.org/abs/2503.06669)
- **Human video:** [EgoMimic](https://arxiv.org/abs/2410.24221) · [EgoScale](https://arxiv.org/abs/2602.16710) · [HumanScale](https://arxiv.org/abs/2606.20521) · [HumanEgo](https://arxiv.org/abs/2605.24934)
- **Synthetic data:** [MimicGen](https://arxiv.org/abs/2310.17596) · [DexMimicGen](https://arxiv.org/abs/2410.24185)
- **Format and tooling:** [LeRobotDataset v3 docs](https://huggingface.co/docs/lerobot/lerobot-dataset-v3) · [LeRobot](https://github.com/huggingface/lerobot)
