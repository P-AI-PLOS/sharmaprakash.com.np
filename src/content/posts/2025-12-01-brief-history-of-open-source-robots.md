---
title: "From a $400,000 Lab Robot to a $660 Kit: A Brief History of Open-Source Robots"
date: "2025-12-01T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "open source", "ROS", "PR2", "ALOHA", "LeRobot", "home robots"]
excerpt: "In 2010 a research robot cost $400,000 and eleven labs got one free. By 2025 a two-armed home robot had a $660 parts list. This is how the price fell, and who could build one at each step."
series: home-robots
seriesOrder: 1
use_featured_image: false
draft: false
comments: true
share: true
---

In May 2010 a company called Willow Garage announced it would [give away eleven PR2 robots, worth over $4 million in total](https://spectrum.ieee.org/050410-willow-garage-giving-away-11-pr2-robots-worth-over-4-million), to research groups chosen from 78 proposals. When it began selling the same robot later that year, [each one cost $400,000](https://spectrum.ieee.org/willow-garage-sells-first-pr2-robots).

In June 2025 a project called XLeRobot published a [dual-arm mobile home robot with a parts list of about $660](https://github.com/Vector-Wangel/XLeRobot), before printing, tools, shipping and tax.

The two machines are not equal. The PR2 is far stronger, more precise and better built. But the second one exists because of the first, and the fifteen years between them are a good map of what "open source" has meant for robots.

A note on dates: this post was last checked on 29 November 2026. Prices are list prices from the source linked at each one.

## Before open source: robots as closed products

For most of the twentieth century a robot was an industrial arm bolted to a factory floor. You bought it from a vendor such as ABB, KUKA or FANUC, programmed it in that vendor's language, and called that vendor when it broke. The software was closed, the mechanical drawings were closed, and the price assumed a car plant was paying.

Research labs were in a similar position. A lab that wanted a robot either bought a closed one or built its own from scratch. Every lab wrote its own drivers, its own motion planner and its own way of passing messages between programs. Code written for one robot rarely ran on another, and a PhD student could spend years on plumbing before doing any research.

Two terms come up through this series, so here they are:

- **Manipulator:** a robot arm, plus the gripper or hand at its end.
- **Mobile manipulator:** a manipulator mounted on a base that drives around. Most robots that could help at home are this shape.

## Shared software first: ROS and the PR2

Willow Garage, founded in 2007, decided the plumbing problem was the real bottleneck. Its answer was ROS, the Robot Operating System. Despite the name, ROS is not an operating system. It is a set of libraries and conventions that let separate programs (a camera driver, a map builder, an arm planner) publish and subscribe to each other's messages, so one lab's arm planner can work with another lab's camera driver.

The public ROS repository was created on 7 November 2007, according to IEEE Spectrum's [history of Willow Garage and ROS](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system), and [ROS 1.0 was released on 22 January 2010](https://web.archive.org/web/2012/http://www.ros.org/news/2010/01/ros-10.html).

The PR2 was the hardware half of the plan: one well-built reference robot, running ROS, in many labs at once. If eleven labs have the same robot, their code is directly comparable and directly reusable. The [eleven recipients](https://spectrum.ieee.org/050410-willow-garage-giving-away-11-pr2-robots-worth-over-4-million) included Stanford, MIT CSAIL, UC Berkeley, Georgia Tech, TU München, Freiburg and the University of Tokyo.

The robot's two most famous demos are still on Willow Garage's YouTube channel. The first is a household task, chosen on purpose.

<figure>
  <iframe src="https://www.youtube-nocookie.com/embed/c3Cq0sy4TBs" title="PR2 Robot Fetches Beer from the Refrigerator" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
  <figcaption>The PR2 fetching a beer from a fridge. Video: <a href="https://www.youtube.com/watch?v=c3Cq0sy4TBs">Willow Garage on YouTube</a>.</figcaption>
</figure>

The second shows the PR2 navigating the Willow Garage office and plugging itself into wall sockets to recharge, the "Milestone 2" test the company set itself before it built more robots.

<figure>
  <iframe src="https://www.youtube-nocookie.com/embed/0S2dc_B-6Kg" title="PR2 Milestone 2 Start to Finish" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
  <figcaption>PR2 Milestone 2: autonomous navigation and self-charging. Video: <a href="https://www.youtube.com/watch?v=0S2dc_B-6Kg">Willow Garage on YouTube</a>.</figcaption>
</figure>

Watch the speed. Everything is slow, and the beer task depended on a known fridge, known bottles and a lot of hand-written code. That limit matters in Part 4.

## Cheaper platforms: TurtleBot and the hobby arms

The PR2 spread the software. It did not spread the hardware, because almost nobody could pay $400,000. Willow Garage's next step went the other way. [The first TurtleBot was built at Willow Garage by Melonee Wise and Tully Foote in November 2010](https://www.turtlebot.com/about/): a small round base, a Microsoft Kinect depth camera and a laptop, running the same ROS. When it went on pre-order on 18 April 2011, [the complete kit sold for $1,199.99](https://web.archive.org/web/20120103010706/http://www.willowgarage.com/blog/2011/04/18/turtlebots-available-preorder).

TurtleBot could not pick anything up. But it gave a student a robot that could map a room and drive through it for the price of a laptop, and the ROS code written for it carried up to larger robots. It became the default teaching robot for a decade.

## Printed bodies

The next change came from 3D printing, which [Part 2](/robotics/3d-printing-and-open-source-robots/) covers in detail. Two projects show the shift.

[InMoov](https://inmoov.fr/project/), started in January 2012 by the French sculptor Gaël Langevin, is a life-size humanoid upper body you print on a hobby printer. Its parts are published under a Creative Commons non-commercial licence.

[Poppy](https://github.com/poppy-project/poppy-humanoid), born in 2012 in Inria's Flowers lab in Bordeaux, is a printed humanoid for research and education. Its README gives the cost of a full build as $8,000–9,000, about 60% of it for the 25 Dynamixel motors. Printing made the body cheap and the motors became most of the bill. That pattern holds for every robot after it.

## Research hardware goes open

Through the 2010s the open projects were mostly hobby and education robots. Around 2019 serious research hardware started to be published too, with full drawings, parts lists and code.

- **Open Dynamic Robot Initiative (ODRI).** A collaboration between the Max Planck Institute for Intelligent Systems, NYU and LAAS-CNRS that set out [to build a low-cost, low-complexity actuator module](https://open-dynamic-robot-initiative.github.io/) and open-source quadrupeds built from it. The [Solo paper](https://arxiv.org/abs/1910.00093) appeared in 2019 and in IEEE Robotics and Automation Letters in 2020. Licence: BSD 3-clause.
- **Stanford Doggo.** A student-built quadruped (four-legged robot) that [costs less than $3,000](https://arxiv.org/abs/1905.04254), published in May 2019 with its design files on [GitHub](https://github.com/Nate711/StanfordDoggoProject).
- **ALOHA.** In April 2023 Tony Zhao, Chelsea Finn and colleagues at Stanford published a two-armed teleoperation rig built [on a $20k budget](https://tonyzhaozh.github.io/aloha/), with a learning method that taught it fine tasks such as opening a translucent condiment cup from about ten minutes of human demonstrations ([paper](https://arxiv.org/abs/2304.13705)). Teleoperation means a person drives the robot remotely, here by moving a matching pair of "leader" arms.
- **Mobile ALOHA.** In January 2024 the same group put ALOHA on a wheeled base and showed it cooking, wiping spills, and calling and entering a lift. Its paper says it was [built with a $32k budget](https://arxiv.org/abs/2401.02117), "comparable to a single industrial cobot", and notes that robots like the PR2 "can cost more than $200k". The [project page](https://mobile-aloha.github.io/) has the demo videos.

ALOHA is the turning point of this history. It showed that cheap, imprecise hardware could do precise work if the learning method made up for it, and that idea now drives the whole field. [Part 4](/robotics/robot-learning-ai-shift/) explains how.

## The current wave: $100 arms and $660 home robots

From 2024 the price dropped by another order of magnitude, and the centre of the community moved from university labs to GitHub and Hugging Face.

- **SO-100 and SO-101.** Printed arms from TheRobotStudio, built from cheap serial-bus servos. The [SO-101 README](https://github.com/TheRobotStudio/SO-ARM100) prices one follower arm at $121.94 in parts and a leader-plus-follower pair at $229.88 (US prices, checked November 2026). Licence: Apache 2.0.
- **LeRobot.** Hugging Face's open-source library for robot learning, [Apache 2.0](https://github.com/huggingface/lerobot). It ties datasets, training code and the SO-101 together. The repository was created in January 2024 and the project was publicly announced in May 2024.
- **LeKiwi.** [An SO-101 arm on a three-wheel omnidirectional base](https://github.com/SIGRobotics-UIUC/LeKiwi) with a Raspberry Pi 5.
- **XLeRobot.** [Two arms on a mobile base for about $660](https://github.com/Vector-Wangel/XLeRobot), aimed squarely at the home.
- **Berkeley Humanoid Lite.** A [sub-$5,000 open-source humanoid](https://github.com/HybridRobotics/Berkeley-Humanoid-Lite) from UC Berkeley, 2025 ([paper](https://arxiv.org/abs/2504.17249)).
- **Reachy Mini.** A small desktop robot from Pollen Robotics and Hugging Face, [$399 or $499 with wireless](https://huggingface.co/blog/reachy-mini), announced in July 2025.

Parts lists, licences and build difficulty for each of these are in [Part 3](/robotics/open-source-household-robots-bom/).

## The timeline at a glance

| Year | Project | What it was | Cost | Source |
|---|---|---|---|---|
| 2007 | ROS | Shared robot software, first public repository | Free | [IEEE Spectrum](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system) |
| 2010 | PR2 | Two-armed research robot, 11 given to labs | $400,000 | [IEEE Spectrum](https://spectrum.ieee.org/willow-garage-sells-first-pr2-robots) |
| 2010 | TurtleBot | Mobile base for teaching ROS | $1,199.99 (2011 pre-order) | [Willow Garage](https://web.archive.org/web/20120103010706/http://www.willowgarage.com/blog/2011/04/18/turtlebots-available-preorder) |
| 2012 | InMoov | Printed life-size humanoid | not stated | [inmoov.fr](https://inmoov.fr/project/) |
| 2012 | Poppy | Printed research humanoid | $8,000–9,000 | [GitHub](https://github.com/poppy-project/poppy-humanoid) |
| 2019 | Stanford Doggo | Open quadruped | under $3,000 | [arXiv](https://arxiv.org/abs/1905.04254) |
| 2019 | ODRI Solo | Open torque-controlled quadruped | not stated | [arXiv](https://arxiv.org/abs/1910.00093) |
| 2023 | ALOHA | Two-arm teleoperation and learning rig | $20,000 | [project page](https://tonyzhaozh.github.io/aloha/) |
| 2024 | Mobile ALOHA | ALOHA on a wheeled base | $32,000 | [arXiv](https://arxiv.org/abs/2401.02117) |
| 2024 | LeRobot | Robot-learning library and dataset hub | Free | [GitHub](https://github.com/huggingface/lerobot) |
| 2025 | SO-101 | Printed arm pair (leader and follower) | $229.88 | [GitHub](https://github.com/TheRobotStudio/SO-ARM100) |
| 2025 | Berkeley Humanoid Lite | Open humanoid | under $5,000 | [GitHub](https://github.com/HybridRobotics/Berkeley-Humanoid-Lite) |
| 2025 | XLeRobot | Dual-arm mobile home robot | about $660 | [GitHub](https://github.com/Vector-Wangel/XLeRobot) |
| 2025 | Reachy Mini | Desktop companion robot | $399 / $499 | [Hugging Face](https://huggingface.co/blog/reachy-mini) |

The same figures on a chart. The vertical axis is logarithmic: each gridline is ten times the one below it.

<figure>
<svg viewBox="0 0 720 360" role="img" aria-label="Scatter chart of open-source robot cost against year on a log scale. PR2 in 2010 at $400,000; Poppy 2012 at about $8,500; Stanford Doggo 2019 under $3,000; ALOHA 2023 at $20,000; Mobile ALOHA 2024 at $32,000; Berkeley Humanoid Lite 2025 under $5,000; XLeRobot 2025 at $660; Reachy Mini 2025 at $399; SO-101 pair 2025 at $230." style="width:100%;height:auto;color:var(--text-default);font-family:inherit">
  <g stroke="var(--border-default)" stroke-width="1">
    <line x1="80" y1="30" x2="690" y2="30"/>
    <line x1="80" y1="97.5" x2="690" y2="97.5"/>
    <line x1="80" y1="165" x2="690" y2="165"/>
    <line x1="80" y1="232.5" x2="690" y2="232.5"/>
    <line x1="80" y1="300" x2="690" y2="300" stroke="var(--border-strong)"/>
  </g>
  <g fill="currentColor" font-size="12" text-anchor="end">
    <text x="72" y="34">$1M</text>
    <text x="72" y="101.5">$100k</text>
    <text x="72" y="169">$10k</text>
    <text x="72" y="236.5">$1k</text>
    <text x="72" y="304">$100</text>
  </g>
  <g fill="currentColor" font-size="12" text-anchor="middle">
    <text x="115.9" y="322">2010</text>
    <text x="259.5" y="322">2014</text>
    <text x="403.1" y="322">2018</text>
    <text x="546.7" y="322">2022</text>
    <text x="654.4" y="322">2025</text>
    <text x="385" y="350" fill="var(--text-muted)">Year published or released</text>
  </g>
  <g fill="var(--accent-600)">
    <circle cx="115.9" cy="56.9" r="6"/>
    <circle cx="187.7" cy="169.8" r="6"/>
    <circle cx="439" cy="200.3" r="6"/>
    <circle cx="582.6" cy="144.7" r="6"/>
    <circle cx="618.5" cy="130.9" r="6"/>
    <circle cx="665" cy="185.3" r="6"/>
    <circle cx="670.5" cy="244.7" r="6"/>
    <circle cx="672" cy="259.4" r="6"/>
    <circle cx="665" cy="275.6" r="6"/>
  </g>
  <g fill="currentColor" font-size="12">
    <text x="126" y="61">PR2 · $400,000</text>
    <text x="198" y="174">Poppy · ~$8,500</text>
    <text x="449" y="205">Stanford Doggo · &lt;$3,000</text>
    <text x="572" y="140" text-anchor="end">ALOHA · $20,000</text>
    <text x="608" y="122" text-anchor="end">Mobile ALOHA · $32,000</text>
    <text x="653" y="189" text-anchor="end">Berkeley Humanoid Lite · &lt;$5,000</text>
    <text x="658" y="248" text-anchor="end">XLeRobot · $660</text>
    <text x="658" y="263" text-anchor="end">Reachy Mini · $399</text>
    <text x="653" y="287" text-anchor="end">SO-101 pair · $230</text>
  </g>
</svg>
<figcaption>Cost of open-source robots against year, log scale. Only figures confirmed on the project's own page or paper are plotted; Poppy is the midpoint of the README's $8,000–9,000 range. Costs are parts lists or budgets, not retail prices, and the robots differ greatly in capability.</figcaption>
</figure>

> [!NOTE]
> These numbers are not like for like. The PR2 price included a finished, supported machine. ALOHA and Mobile ALOHA are research budgets. SO-101 and XLeRobot are parts lists you assemble yourself, and exclude the printer, the filament and your weekends.

## What changed each time

Read the timeline as two questions: who could afford a robot, and who could change one.

In 2010 the answer to both was eleven well-funded labs. The software was open, so anyone could read it, but you needed a $400,000 robot to run it.

TurtleBot made the first answer "any university with a laptop budget". Printed humanoids like InMoov and Poppy made the second answer "anyone with a printer": you could download the body, change a bracket and print it again.

ALOHA changed what cheap hardware was for. Before 2023, low cost meant toy. After it, a $20,000 rig with a good learning method could do work that once needed a precise industrial arm.

The current wave made both answers "almost anyone". A $230 arm pair runs the same LeRobot code as a university lab, and a home builder can record demonstrations and share them on the same hub. That is why a software engineer with a 3D printer and a gaming GPU can now take part. It is also why the rest of this series is about data and learning more than hardware.

## Go deeper

- **PR2 and ROS:** [IEEE Spectrum, "Wizards of ROS"](https://spectrum.ieee.org/amp/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system-2650276292) · [TurtleBot history](https://www.turtlebot.com/about/)
- **InMoov:** [project](https://inmoov.fr/project/) · [build guide](https://inmoov.fr/build-yours/) · [STL parts viewer](https://inmoov.fr/inmoov-stl-parts-viewer/)
- **Poppy:** [repository, BOM and assembly docs](https://github.com/poppy-project/poppy-humanoid)
- **ODRI:** [site](https://open-dynamic-robot-initiative.github.io/) · [GitHub](https://github.com/open-dynamic-robot-initiative)
- **Stanford Doggo:** [paper](https://arxiv.org/abs/1905.04254) · [repository](https://github.com/Nate711/StanfordDoggoProject)
- **ALOHA / Mobile ALOHA:** [ALOHA](https://tonyzhaozh.github.io/aloha/) · [Mobile ALOHA](https://mobile-aloha.github.io/)
- **Build one today:** [SO-101 repository and BOM](https://github.com/TheRobotStudio/SO-ARM100) · [LeRobot SO-101 guide](https://huggingface.co/docs/lerobot/so101) · [XLeRobot](https://github.com/Vector-Wangel/XLeRobot) · [LeKiwi](https://github.com/SIGRobotics-UIUC/LeKiwi) · and the full comparison in [Part 3](/robotics/open-source-household-robots-bom/)

Next: [how 3D printing made robots something you can build at home](/robotics/3d-printing-and-open-source-robots/).
