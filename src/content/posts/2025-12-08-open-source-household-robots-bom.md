---
title: "Open-Source Household Robots You Can Build: Parts Lists, Costs and Source"
date: "2025-12-08T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "open hardware", "home robots", "TidyBot++", "XLeRobot", "LeKiwi", "SO-101", "LeRobot", "BOM"]
excerpt: "Thirteen open-source robot projects for the home, from a $230 arm pair to a $10,000 mobile manipulator, with the parts list, build guide, licence and status of each, checked in November 2026."
series: home-robots
seriesOrder: 3
cover: "/images/blog/home-robots/open-source-household-robots-bom/cover.png"
thumb: "/images/blog/home-robots/open-source-household-robots-bom/thumb.png"
use_featured_image: true
draft: false
comments: true
share: true
---

This page lists every open-source robot I could find that is aimed at, or has been shown working in, a home. For each one I checked the project's own repository or documentation in November 2026 for the price, the parts list, the build guide, the licence and whether anyone is still working on it.

Two terms come up on every line. A **BOM** (bill of materials) is the parts list with prices and supplier links. A **mobile manipulator** is a robot that can drive around and also has at least one arm, which is what most household chores need. [Part 1](/robotics/brief-history-of-open-source-robots/) covers how these projects came to exist, and [Part 2](/robotics/3d-printing-and-open-source-robots/) covers why most of them are 3D-printed.

<figure>
<video controls muted loop playsinline preload="none" poster="/images/blog/home-robots/open-source-household-robots-bom/cover.png" src="https://tidybot2.github.io/videos/autonomous/IMG_0645-2x.mp4" style="width:100%;aspect-ratio:16/9" aria-label="TidyBot++ opening a fridge door on its own"></video>
<figcaption>TidyBot++ opening a fridge with a learned policy, no operator (2× speed). Video: <a href="https://tidybot2.github.io/">TidyBot++ project</a>, CC BY-SA 4.0.</figcaption>
</figure>

## The comparison table

Prices are the projects' own figures, in US dollars, checked on 29 November 2026. They exclude 3D printing, shipping and tax unless the note says otherwise.

| Project | Type | Project's stated cost | BOM published | Licence (code / hardware) | Build effort | Status (Nov 2026) |
|---|---|---|---|---|---|---|
| [SO-101](#so-101) | Arm pair | $229.88 (two arms) | Yes | Apache-2.0 | Print + assemble | Repo live, no releases |
| [OpenArm](#openarm) | Research arm | $6,500 bimanual system | Yes | Apache-2.0 / CERN-OHL-S-2.0 | Advanced | Active |
| [LeKiwi](#lekiwi) | Mobile arm | $482–499 | Yes | Apache-2.0 | Print + assemble | Repo live, no releases |
| [XLeRobot](#xlerobot) | Dual-arm mobile | From ~$660 | Yes | Apache-2.0 | Under 4 h assembly | Active |
| [Sourccey](#sourccey) | Dual-arm mobile | Not published | No | Not stated | Unknown | Pre-launch |
| [TidyBot++](#tidybot) | Mobile base for big arms | $5,205–6,273 base only | Yes | Docs CC BY 4.0 | Advanced | Research release (2024) |
| [YOR](#yor) | Bimanual mobile with lift | Under $10,000 | Yes | Not stated | Advanced | Research release (2026) |
| [OOMWOO](#oomwoo) | Robot vacuum | ~$130–270 robot, excl. computer | Yes | Apache-2.0 / TBD | Not buildable yet | Simulation only |
| [Valetudo](#valetudo) | Vacuum firmware add-on | Free + a supported vacuum | n/a | Apache-2.0 | Easy to hard | Active (2026.10.0) |
| [Reachy Mini](#reachy-mini) | Desktop companion | $399 / $499 kit | n/a (sold as kit) | Apache-2.0 / CC BY-SA-NC | 2–3 h | Shipping |
| [Berkeley Humanoid Lite](#berkeley-humanoid-lite) | Humanoid | Under $5,000 | Yes | MIT / CC BY-SA 4.0 | Advanced | Last push Mar 2026 |
| [LeRobot](https://github.com/huggingface/lerobot) | Software | Free | n/a | Apache-2.0 | `pip install` | Active (v0.7.0) |
| [HomeRobot](https://github.com/facebookresearch/home-robot) | Software | Free | n/a | MIT | Research stack | Dormant since Jun 2024 |

One project I looked at is not in the table. Arctos MX1 has only [a firmware repository](https://github.com/arctosrobotics/MX1-esp32-firmware) with four commits and no licence, price or BOM I could read, so it is too thin to recommend yet.

## Arms

An arm on a desk cannot tidy a room, but it is where almost everyone starts. It is the cheapest way to learn **teleoperation** (driving a robot by hand, here by moving a matching "leader" arm) and **imitation learning** (training a model to copy recorded demonstrations), which [Part 4](/robotics/robot-learning-ai-shift/) explains.

### SO-101

<figure>
<img src="/images/blog/home-robots/open-source-household-robots-bom/so101-follower.webp" alt="The SO-101 follower arm, a small six-joint 3D-printed arm with a gripper" loading="lazy" />
<figcaption>SO-101 follower arm. Image: <a href="https://github.com/TheRobotStudio/SO-ARM100">TheRobotStudio/SO-ARM100</a> (Apache-2.0).</figcaption>
</figure>

The SO-101 from TheRobotStudio and Hugging Face is a pair of printed arms: a follower that does the work and a leader you move by hand. It is the arm on LeKiwi and XLeRobot, so learning it carries straight over to the mobile robots below.

- **At home:** pick-and-place on a table, folding practice, data collection for your own policies.
- **Cost:** $229.88 for both arms, or $121.94 for one follower, parts only ([repository](https://github.com/TheRobotStudio/SO-ARM100#sourcing-parts), checked November 2026).
- **Build:** print in PLA+ (plates for 220 mm beds are provided), then screw it together with small Phillips drivers. No assembly time is stated.
- **Licence:** Apache-2.0.

### OpenArm

OpenArm from Enactic is a different class: a seven-joint human-sized arm designed to be **backdrivable** (you can push it by hand and it gives way), which makes it safer near people. It is built for research labs, not hobby desks.

- **At home:** none demonstrated. The project shows research workcells and teleoperation.
- **Cost:** the [README](https://github.com/enactic/openarm) gives "$6,500 USD for a complete bimanual system". Resellers on the [purchase page](https://docs.openarm.dev/purchase) list single units from about $4,699 to $7,080. A $3,240 kit price circulates on third-party sites; I found it on none of Enactic's pages, so I have left it out.
- **Licence:** software Apache-2.0, hardware CERN-OHL-S-2.0 ([hardware repo](https://github.com/enactic/openarm_hardware)). The CERN licence is "strongly reciprocal": if you share a modified design, you share its source too.

## Mobile helpers

This is the group that matters for a household robot: something that can cross a room, reach a counter and come back.

### LeKiwi

LeKiwi from SIGRobotics at UIUC puts an SO-101 arm on a small three-wheel **omnidirectional** base (it can slide sideways as well as drive forwards) with a Raspberry Pi on board.

<figure>
<img src="/images/blog/home-robots/open-source-household-robots-bom/lekiwi.jpg" alt="LeKiwi: a small round three-wheeled base carrying an SO-101 arm and a camera" loading="lazy" />
<figcaption>LeKiwi. Image: <a href="https://github.com/SIGRobotics-UIUC/LeKiwi">SIGRobotics-UIUC/LeKiwi</a> (Apache-2.0).</figcaption>
</figure>

- **At home:** the [LeRobot guide](https://huggingface.co/docs/lerobot/lekiwi) suggests picking objects into a bin as a first task. It drives with WASD keys while you teleoperate the arm.
- **Cost:** $482 (12 V) or $499 (5 V) per the [BOM](https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/BOM.md); the base alone is $184–252. Printing excluded.
- **Build:** [assembly](https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/Assembly.md) and [printing](https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/3DPrinting.md) guides in the repo.
- **Licence:** Apache-2.0.

### XLeRobot

XLeRobot takes the LeKiwi idea and doubles it: two SO-101 arms, a head camera and a taller frame, on a base built from parts you can buy almost anywhere. It is the cheapest dual-arm home robot with a full parts list.

<figure>
<iframe src="https://www.youtube-nocookie.com/embed/upB1CEFeOlk?controls=1" title="XLeRobot assembly tutorial" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<figcaption>XLeRobot assembly tutorial, linked from the <a href="https://github.com/Vector-Wangel/XLeRobot">XLeRobot repository</a>. <a href="https://www.youtube.com/watch?v=upB1CEFeOlk">Watch on YouTube</a>.</figcaption>
</figure>

- **At home:** the README describes household-chore demos and says version 0.2.0 was capable of autonomous household tasks, without listing which tasks.
- **Cost:** "starts from $660" for the basic build, excluding printing, tools, shipping and tax; a stereo head camera adds $30, a Raspberry Pi $79 and a RealSense depth camera $220 ([README](https://github.com/Vector-Wangel/XLeRobot)). A separate group's [preprint](https://arxiv.org/abs/2603.09051) (March 2026) adds a Jetson Orin Nano for onboard compute and keeps the total under $1,300.
- **Limits:** each arm lifts about 1 kg. That rules out a full pot or a laundry basket.
- **Build:** "&lt;4hrs total assembly time" after printing. [Parts list](https://xlerobot.readthedocs.io/en/latest/hardware/getting_started/material.html), [printing](https://xlerobot.readthedocs.io/en/latest/hardware/getting_started/3d.html), [assembly](https://xlerobot.readthedocs.io/en/latest/hardware/getting_started/assemble.html).
- **Licence:** Apache-2.0. Status: version 0.3.0, with a two-wheel base variant released in December 2025.

### Sourccey

Sourccey from Vulcan Robotics is a taller dual-arm robot on mecanum wheels. Its [site](https://vulcanrobotics.ai/) says "Coming Soon", with launch in November 2026 and the first robots shipping to early users in December 2026.

> [!WARNING]
> Most of what has been written about Sourccey comes from one [OpenSourceForU article](https://www.opensourceforu.com/2026/08/sourccey-brings-open-source-robotics-home/) (August 2026): about 1 m tall, under 16 kg, mostly PLA, two five-joint arms, LiDAR, and built-in models for folding clothes. It also said shipping would start in September, which the company's own roadmap now puts in December. No price is published, and the [hardware repository](https://github.com/vulcan-forge/sourccey-hardware) has a draft assembly manual but no licence file and no BOM. Treat it as announced, not buildable.

### TidyBot++

TidyBot++ is the most capable open design here, and the best documented. It comes from Princeton, Stanford and Dexterity ([paper](https://arxiv.org/abs/2412.10447), CoRL 2024). It is not a whole robot: it is a heavy-duty holonomic mobile base that carries a research arm (Kinova, Franka, ARX5, xArm, UR5 or ViperX), plus a phone app for teleoperation. You point your phone, the arm follows; the recorded demonstrations train a **diffusion policy**, a model that learns to produce smooth motions from examples.

<figure>
<iframe src="https://www.youtube-nocookie.com/embed/6MH7dhyIUdQ?controls=1" title="TidyBot++ overview video" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<figcaption>TidyBot++ overview. Video: <a href="https://tidybot2.github.io/">TidyBot++ project</a>. <a href="https://www.youtube.com/watch?v=6MH7dhyIUdQ">Watch on YouTube</a>.</figcaption>
</figure>

The project page shows six tasks the robot did on its own after training. Three of them:

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:var(--space-4)">
<figure>
<video controls muted loop playsinline preload="none" src="https://tidybot2.github.io/videos/autonomous/IMG_0598-2x.mp4" style="width:100%" aria-label="TidyBot++ loading a dishwasher"></video>
<figcaption>Load dishwasher</figcaption>
</figure>
<figure>
<video controls muted loop playsinline preload="none" src="https://tidybot2.github.io/videos/autonomous/IMG_0661-2x.mp4" style="width:100%" aria-label="TidyBot++ wiping a countertop"></video>
<figcaption>Wipe countertop</figcaption>
</figure>
<figure>
<video controls muted loop playsinline preload="none" src="https://tidybot2.github.io/videos/autonomous/IMG_0616-2x.mp4" style="width:100%" aria-label="TidyBot++ taking out the trash"></video>
<figcaption>Take out trash</figcaption>
</figure>
</div>
<p><small>Autonomous policies at 2× speed. Videos: <a href="https://tidybot2.github.io/">TidyBot++ project</a>, CC BY-SA 4.0. The page also shows watering a plant and loading laundry, and teleoperated runs of unloading an oven, setting a table and scrubbing a bathtub.</small></p>

For a flat, the specification videos matter as much as the chores. The base crosses door thresholds, elevator gaps and 6.5° ramps:

<figure>
<video controls muted loop playsinline preload="none" src="https://tidybot2.github.io/videos/specs/IMG_8794.mp4" style="width:100%;aspect-ratio:16/9" aria-label="TidyBot++ base rolling over a door threshold"></video>
<figcaption>TidyBot++ base crossing a door threshold. Video: <a href="https://tidybot2.github.io/">TidyBot++ project</a>, CC BY-SA 4.0.</figcaption>
</figure>

- **Cost:** mobile base $5,379.63 (Kinova version), $6,272.77 (Franka) or $5,205.71 (ARX5) per the [BOM](https://tidybot2.github.io/docs/bom). The drive system alone is about $4,400. These are base totals; the arm is extra, and a research arm costs more than the base.
- **Build:** about three days of printing, custom shafts that take two to three weeks to arrive, Loctite, Torx and hex drivers. [Assembly guide](https://tidybot2.github.io/docs), [usage guide](https://tidybot2.github.io/docs/usage), [code](https://github.com/jimmyyhwu/tidybot2).
- **Licence:** website CC BY-SA 4.0, documentation CC BY 4.0. Check the repository for the code licence before you fork it.

<figure>
<img src="/images/blog/home-robots/open-source-household-robots-bom/cover.png" alt="TidyBot++ with a Kinova arm mounted on its square holonomic base" loading="lazy" />
<figcaption>TidyBot++ with a Kinova arm. Photo: <a href="https://tidybot2.github.io/">TidyBot++ project</a>, CC BY-SA 4.0 (resized).</figcaption>
</figure>

### YOR

YOR ("Your Own Robot"; [preprint](https://arxiv.org/abs/2602.11150), February 2026, from a group that includes Lerrel Pinto and Soumith Chintala) is an omnidirectional base with a telescopic lift and two arms. The lift is the interesting part for homes: it reaches both the floor and a kitchen shelf.

- **At home:** the paper shows whole-body control, two-arm manipulation and autonomous navigation, not named chores.
- **Cost:** "under 10,000 USD" in the paper; "~$10k BOM price" in the [build guide](https://build.yourownrobot.ai/). The [BOM](https://docs.google.com/spreadsheets/d/1GDxBS6ucfL-fw-ZQtKJndYl2ijbO_JREO6FNqKc-5tE/edit) is a shared spreadsheet; CAD is in a [Drive folder](https://drive.google.com/drive/folders/1tw8U_9vJNH62akpPTpBVhS0iCqSftXE5).
- **Build:** 29 printed parts and a laser-cut steel plate.
- **Licence:** I found no code repository or hardware licence on the project's pages. A blog reports MIT; I could not confirm it.

## Floor cleaning

### OOMWOO

OOMWOO is an attempt at an open-source robot vacuum: Raspberry Pi compute module, ROS 2 navigation, a 2D LiDAR, Home Assistant integration and a printed body. It has a lot of attention (about 13,000 GitHub stars) and is honest about where it is.

- **Status:** the README says "Not buildable yet – you can run it in simulation today." Version 0 targets basic cleaning and mapping.
- **Cost:** the [BOM](https://github.com/makerspet/oomwoo/blob/main/BOM.md) estimates about $130–270 for the robot without the computer.
- **Licence:** code Apache-2.0; hardware licence "TBD".

### Valetudo

[Valetudo](https://valetudo.cloud) is the practical option today. It is not a robot but software that replaces the vendor cloud on a vacuum you already own, so the robot runs entirely on your network with a web UI, a REST API and MQTT for Home Assistant. It is "not a custom firmware"; it runs alongside the vendor's.

- **Cost:** free, plus a [supported vacuum](https://valetudo.cloud/pages/general/supported-robots/) (Dreame, Roborock, Xiaomi and others). Used ones are fine.
- **Build:** rooting ranges from a USB cable on some Dreame models to full disassembly on a Roborock S6 or S7.
- **Licence:** Apache-2.0. Latest release 2026.10.0 (18 October 2026).

If you already run a home network, this is the easiest first robot: a known, cheap, local-only vacuum while the arm projects mature.

## Companions and learning kits

### Reachy Mini

Reachy Mini from Pollen Robotics and Hugging Face is a small desktop robot with an expressive head and two antennas. It does no chores. It is the friendliest way to write Python for a robot and see the result in an evening.

- **Cost:** $399 (Lite, wired) or $499 (wireless) on the [Pollen page](https://pollen-robotics.com/reachy-mini/), excluding shipping, duties and tax; "ships within 90 days of purchase". A $149 mobile hoverboard base is on pre-order. Checked November 2026.
- **Build:** a kit; 2–3 hours, no soldering.
- **Licence:** software Apache-2.0; hardware designs CC BY-SA-NC per the [README](https://github.com/pollen-robotics/reachy_mini) (non-commercial).

## Legged, for comparison

### Berkeley Humanoid Lite

A humanoid about a metre tall, from UC Berkeley's Hybrid Robotics lab, built around 3D-printed cycloidal gearboxes (a compact gear type that tolerates printed plastic well). It is here to show what legs cost in money and effort compared with wheels.

<figure>
<iframe src="https://www.youtube-nocookie.com/embed/5qgEJpEf3pQ?controls=1" title="Berkeley Humanoid Lite" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<figcaption>Berkeley Humanoid Lite, from the <a href="https://lite.berkeley-humanoid.org/">project page</a>. <a href="https://www.youtube.com/watch?v=5qgEJpEf3pQ">Watch on YouTube</a>.</figcaption>
</figure>

- **Cost:** "under $5,000 (based on U.S. market prices)" ([project page](https://lite.berkeley-humanoid.org/)).
- **Build:** 22 actuators, parts printable on a 200 mm FDM printer, high-power electronics. [Docs](https://berkeley-humanoid-lite.gitbook.io/docs), [code](https://github.com/HybridRobotics/Berkeley-Humanoid-Lite), [paper](https://arxiv.org/abs/2504.17249).
- **Licence:** code MIT; other assets CC BY-SA 4.0.

It walks and can be teleoperated. For the same money, TidyBot++'s base plus a cheap arm or a YOR does far more in a kitchen.

## Software you run on them

**[LeRobot](https://github.com/huggingface/lerobot)** (Hugging Face, Apache-2.0) is the common layer under most of the cheap hardware above. It handles teleoperation, recording datasets to the Hugging Face Hub, and training and running imitation-learning and vision-language-action policies. It supports SO-100/101, LeKiwi, OpenArm, Reachy 2 and others; v0.7.0 was released on 5 November 2026. If you build anything from this page, this is the software you will spend your time in, and the training runs fit on a home GPU.

**[HomeRobot](https://github.com/facebookresearch/home-robot)** (Meta, MIT) is a research stack for "find an object, pick it up, put it somewhere" on the Hello Robot Stretch. It is not archived, but the last push was in June 2024. Read it for ideas; do not start a new build on it.

## What nobody has built yet

I found no open-hardware project for window cleaning, watering plants (beyond TidyBot++ doing it as a demo), or cooking. If you want one of those, you are designing it yourself.

## Which one for which home

**A single room, or a desk to learn on.** Start with an SO-101 pair ($230 in parts) and LeRobot. Add Reachy Mini if you want something to program in Python without touching a screwdriver. Total about  with the wired Reachy Mini.

**A multi-room flat with door sills.** XLeRobot is the realistic build, from about $660, or under $1,300 with onboard compute. Check that its small wheels clear your sills before printing, because TidyBot++ is the only project here that publishes threshold tests. Put Valetudo on a used vacuum for the floors while you wait.

**A budget above $5,000.** TidyBot++ is the best documented design with the most home demonstrations, but remember the $5,200–6,300 is for the base; the arm comes on top. YOR, at under $10,000 with two arms and a lift, is the alternative if you want floor-to-shelf reach and can live without a code licence for now.

[Part 4](/robotics/robot-learning-ai-shift/) explains how these robots learn tasks from a few dozen demonstrations, and [Part 6](/robotics/robot-training-data/) covers where that training data comes from.

## Build it

| Project | Repository | BOM | Build guide |
|---|---|---|---|
| SO-101 | [TheRobotStudio/SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100) | [Sourcing parts](https://github.com/TheRobotStudio/SO-ARM100#sourcing-parts) | [LeRobot SO-101](https://huggingface.co/docs/lerobot/so101) |
| OpenArm | [enactic/openarm](https://github.com/enactic/openarm) | [Drive folder](https://drive.google.com/drive/folders/14RM-fIPml0HTMnt2zcTXjNxJj9s2R_mG) | [docs.openarm.dev](https://docs.openarm.dev/hardware/) |
| LeKiwi | [SIGRobotics-UIUC/LeKiwi](https://github.com/SIGRobotics-UIUC/LeKiwi) | [BOM.md](https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/BOM.md) | [Assembly.md](https://github.com/SIGRobotics-UIUC/LeKiwi/blob/main/Assembly.md) |
| XLeRobot | [Vector-Wangel/XLeRobot](https://github.com/Vector-Wangel/XLeRobot) | [Materials](https://xlerobot.readthedocs.io/en/latest/hardware/getting_started/material.html) | [Assembly](https://xlerobot.readthedocs.io/en/latest/hardware/getting_started/assemble.html) |
| TidyBot++ | [jimmyyhwu/tidybot2](https://github.com/jimmyyhwu/tidybot2) | [BOM](https://tidybot2.github.io/docs/bom) | [Docs](https://tidybot2.github.io/docs) |
| YOR | — | [Spreadsheet](https://docs.google.com/spreadsheets/d/1GDxBS6ucfL-fw-ZQtKJndYl2ijbO_JREO6FNqKc-5tE/edit) | [build.yourownrobot.ai](https://build.yourownrobot.ai/) |
| OOMWOO | [makerspet/oomwoo](https://github.com/makerspet/oomwoo) | [BOM.md](https://github.com/makerspet/oomwoo/blob/main/BOM.md) | Not published yet |
| Valetudo | [Hypfer/Valetudo](https://github.com/Hypfer/Valetudo) | — | [valetudo.cloud](https://valetudo.cloud) |
| Reachy Mini | [pollen-robotics/reachy_mini](https://github.com/pollen-robotics/reachy_mini) | Kit | [Pollen page](https://pollen-robotics.com/reachy-mini/) |
| Berkeley Humanoid Lite | [HybridRobotics/Berkeley-Humanoid-Lite](https://github.com/HybridRobotics/Berkeley-Humanoid-Lite) | In docs | [GitBook](https://berkeley-humanoid-lite.gitbook.io/docs) |
| LeRobot | [huggingface/lerobot](https://github.com/huggingface/lerobot) | — | [Docs](https://huggingface.co/docs/lerobot) |
