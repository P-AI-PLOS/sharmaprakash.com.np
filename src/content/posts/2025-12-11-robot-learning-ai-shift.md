---
title: "Why Robots Started Learning Chores: The AI Shift Since 2023"
date: "2025-12-11T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "imitation learning", "VLA", "ALOHA", "LeRobot", "Physical Intelligence", "home robots"]
excerpt: "In 2023 cheap robot arms started learning chores from about fifty human demonstrations. Here is what changed, what the big vision-language-action models add, and what still fails."
series: home-robots
seriesOrder: 4
use_featured_image: false
draft: false
comments: true
share: true
---

Parts 1 to 3 were about hardware: how robots got cheap enough to print and assemble at home. A cheap robot is useless if it cannot do anything, though. This post is about the other half. Since 2023, robots have started *learning* chores instead of being programmed for them. That change is why a $660 kit from [Part 3](/robotics/open-source-household-robots-bom/) is worth building at all.

I am writing this on 29 November 2026. Every paper below has a date, and most of what I describe is less than three years old.

## The old way: one object, one place, one program

For most of robotics history, getting a robot arm to pick up a cup meant writing the motion yourself. You measured where the cup would be, computed the joint angles to reach it (*inverse kinematics*: going from "where should the hand be" to "what angle should each joint be at"), planned a path around obstacles, and closed the gripper. It worked well in factories, where the cup is always in the same place.

A home breaks every one of those assumptions. The cup is somewhere different every day, it might be a mug or a glass, and someone has left a phone next to it. Hans Moravec described the underlying problem in his 1988 book *Mind Children*. He wrote that "it is comparatively easy to make computers exhibit adult-level performance in solving problems on intelligence tests or playing checkers, and difficult or impossible to give them the skills of a one-year-old when it comes to perception and mobility." That became known as **Moravec's paradox**. Chess fell to computers decades before folding a towel did.

## 2023: fifty demonstrations and a $20,000 robot

The turn came from a Stanford group in April 2023. Tony Zhao, Vikash Kumar, Sergey Levine and Chelsea Finn published [*Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware*](https://arxiv.org/abs/2304.13705). It introduced two things.

- **ALOHA**, a two-armed robot built from off-the-shelf parts. The [project page](https://tonyzhaozh.github.io/aloha/) puts the budget at about $20k. A person drives it with a second, smaller pair of arms: move the "leader" arms by hand and the "follower" arms copy you. That is *teleoperation*, controlling a robot remotely in real time.
- **ACT** (Action Chunking with Transformers), a learning method. You record a person doing a task through the leader arms, and a neural network learns to copy it. The network predicts a short *chunk* of future joint positions at once rather than one step at a time, which keeps the motion smooth.

The approach is called **imitation learning**: the robot learns a *policy* (the function from "what I see and feel now" to "what I do next") by imitating demonstrations. The paper's abstract reports six real tasks at 80–90% success from "only 10 minutes" of demonstrations. The project page says that is about 50 demonstrations per task, with tasks like slotting a battery and opening a small cup.

In January 2024 the same group added a wheeled base and released [Mobile ALOHA](https://mobile-aloha.github.io/) ([paper](https://arxiv.org/abs/2401.02117)): cooking, wiping and calling a lift with 50 demonstrations per task. They also found that mixing in data from the static ALOHA robot raised success rates by up to 90%. That result matters again in [Part 6](/robotics/robot-training-data/).

In parallel, Cheng Chi and colleagues at Columbia published [Diffusion Policy](https://arxiv.org/abs/2303.04137) (March 2023). It uses the same kind of model that generates images from noise, but generates robot actions instead. Across 12 tasks from four benchmarks it reported an average improvement of 46.9% over earlier methods. Diffusion policies handle a task that can be done several valid ways better than earlier methods did: going left or right around a mug, say, instead of averaging the two and hitting it.

> [!NOTE]
> Watch the names. Tony Zhao (ALOHA, ACT) and Cheng Chi (Diffusion Policy, UMI) later co-founded Sunday Robotics, one of the home-robot companies in [Part 5](/robotics/why-home-robot-startups-teleoperate/).

### What a learned policy looks like

Learned policies are easier to understand once you watch one. TidyBot++, an open-source mobile robot that I cover in [Part 3](/robotics/open-source-household-robots-bom/), shows policies trained by imitation opening a fridge, wiping a counter, loading a dishwasher and taking out the rubbish.

<iframe src="https://www.youtube-nocookie.com/embed/6MH7dhyIUdQ?controls=1" title="TidyBot++: An Open-Source Holonomic Mobile Manipulator for Robot Learning" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>

*TidyBot++ project video, including autonomous policy rollouts in a real home. Credit: the TidyBot++ team, [tidybot2.github.io](https://tidybot2.github.io/) (site licensed CC BY-SA 4.0).*

The project page labels which clips are autonomous (shown at 2x speed) and which are teleoperated (4x). That distinction will come up in every remaining post of the series.

## 2023–2026: vision-language-action models

ACT and Diffusion Policy train one small model per task. The next step was to train one large model on many tasks and many robots, and to let it take instructions in plain language. These are **vision-language-action models (VLAs)**: a model that takes camera images and a text instruction and outputs robot actions.

| Model | From | Date | What it showed | Open? |
|---|---|---|---|---|
| [RT-2](https://arxiv.org/abs/2307.15818) | Google DeepMind | Jul 2023 | Wrote robot actions as text tokens, so a web-trained vision-language model could output them. Followed instructions it had no robot data for, like moving an object onto a particular number or icon. Coined "vision-language-action". | No |
| [OpenVLA](https://arxiv.org/abs/2406.09246) | Stanford and others | Jun 2024 | 7B parameters, trained on 970k real robot demonstrations. Beat the 55B RT-2-X by 16.5 points of task success across 29 tasks. | Checkpoints and code released |
| [π0](https://arxiv.org/abs/2410.24164) | Physical Intelligence | Oct 2024 | One model across single-arm, two-arm and mobile robots; folded laundry, cleared tables, assembled boxes. | Weights in [openpi](https://github.com/Physical-Intelligence/openpi) (Apache 2.0) |
| [GR00T N1](https://arxiv.org/abs/2503.14734) | NVIDIA | Mar 2025 | Humanoid model trained on robot data, human video and synthetic data; a "slow" vision-language module plus a "fast" action generator. | [Isaac-GR00T](https://github.com/NVIDIA/Isaac-GR00T); weights under NVIDIA's open model licence |
| [π0.5](https://arxiv.org/abs/2504.16054) | Physical Intelligence | Apr 2025 | Long, multi-step cleaning of kitchens and bedrooms in homes it had never seen. | Weights in openpi |
| [SmolVLA](https://arxiv.org/abs/2506.01844) | Hugging Face | Jun 2025 | 450M parameters, trained on community datasets; the abstract says it trains on a single GPU and runs on consumer GPUs or even CPUs. | Yes, in [LeRobot](https://github.com/huggingface/lerobot) |
| [π\*0.6](https://arxiv.org/abs/2511.14759) | Physical Intelligence | Nov 2025 | Improves on the robot's own experience plus human corrections (reinforcement learning); more than doubled throughput on the hardest tasks, such as making espresso. | Paper |
| [π0.7](https://arxiv.org/abs/2604.15483) | Physical Intelligence | Apr 2026 | Instructions can include subgoal images and notes on *how* to do the task; folded laundry on a robot it was not trained on. | Paper |

NVIDIA's current release is GR00T N1.7, a 3B-parameter model per the [repository](https://github.com/NVIDIA/Isaac-GR00T), which describes the weights as commercially usable.

Read that table as a timeline, not a leaderboard. Each lab measures on its own tasks and robots, so the numbers do not compare across rows.

## Why language models mattered to robots

The obvious guess is that robots got smart by borrowing ChatGPT's brain. That is partly true: RT-2, OpenVLA and π0 all start from a pre-trained vision-language model, so they arrive already knowing what a "mug" or "the smallest object" looks like. RT-2 used that to pick a rock as an improvised hammer.

The bigger transfer was the *recipe*. Language models showed that one large model trained on a large, mixed dataset beats many small specialised models, and that it improves predictably as you add data. Robotics borrowed that bet. The catch is that the internet is full of text and has almost no robot actions, so every lab in this table has had to build its own data. That problem gets [Part 6](/robotics/robot-training-data/) to itself, and it is why the companies in [Part 5](/robotics/why-home-robot-startups-teleoperate/) behave the way they do.

## What still fails

The demos are real, but they are chosen. From the papers and project pages, the limits look like this:

- **Long tasks.** A single pick works much more often than a sequence of twenty picks, because small failure rates compound. π0.5 is notable precisely because it strings steps together in unseen homes; it does not do so every time.
- **New places.** ALOHA's own guidance is to record demonstrations in several locations. A policy trained in one kitchen often fails under different light or with a different counter.
- **Failure cases are on the project pages.** ALOHA and Mobile ALOHA both publish failure videos next to their successes. Watch those before you believe the success videos.
- **Wet, hot, sharp, heavy.** None of the open systems above claims to handle a hot pan or a kitchen knife safely, and the hobby arms in Part 3 lift about a kilogram.
- **Speed.** Most published rollouts are sped up. TidyBot++ labels its autonomous clips 2x. Real-time robot chores are slow.

## What this means for a hobbyist

Training a policy no longer needs a lab.

The [LeRobot imitation-learning guide](https://huggingface.co/docs/lerobot/il_robots) walks through an SO-101 arm trained with ACT. Its advice: "We suggest recording at least 50 episodes, with 10 episodes per location." Training "should take several hours" on an NVIDIA GPU or Apple silicon, with Colab as a fallback. SmolVLA's [announcement](https://huggingface.co/blog/smolvla) says the model can "train on a single consumer GPU, or even a MacBook."

For a home build, that means:

1. Build a cheap arm or mobile base from [Part 3](/robotics/open-source-household-robots-bom/).
2. Record 50 or so demonstrations of one small chore with a leader arm, spread across rooms.
3. Train ACT or fine-tune SmolVLA on a home GPU (the same machines from my [homelab series](/homelab/my-homelab-hardware-and-network/)).
4. Expect it to work in the rooms you recorded in, and to fail in surprising ways elsewhere.

Step 4 is the honest version of where the field is. The people selling $20,000 home robots face the same limit at a larger scale. [Part 5](/robotics/why-home-robot-startups-teleoperate/) looks at how they handle it: a person on the other end of the camera.

## Go deeper

- **ALOHA and ACT:** [paper](https://arxiv.org/abs/2304.13705) · [project page and hardware](https://tonyzhaozh.github.io/aloha/) · [Mobile ALOHA](https://mobile-aloha.github.io/)
- **Diffusion Policy:** [paper](https://arxiv.org/abs/2303.04137) · [project page](https://diffusion-policy.cs.columbia.edu/)
- **OpenVLA:** [paper](https://arxiv.org/abs/2406.09246) · [project page](https://openvla.github.io/)
- **Physical Intelligence:** [openpi weights and code](https://github.com/Physical-Intelligence/openpi) · [π0 paper](https://arxiv.org/abs/2410.24164) · [π0.5 paper](https://arxiv.org/abs/2504.16054)
- **NVIDIA GR00T:** [Isaac-GR00T repository](https://github.com/NVIDIA/Isaac-GR00T)
- **Train your own:** [LeRobot](https://github.com/huggingface/lerobot) · [imitation-learning guide](https://huggingface.co/docs/lerobot/il_robots) · [SmolVLA](https://huggingface.co/blog/smolvla)
- **Hardware to run it on:** TidyBot++ [docs and BOM](https://tidybot2.github.io/docs/bom), and the full list in [Part 3](/robotics/open-source-household-robots-bom/)
