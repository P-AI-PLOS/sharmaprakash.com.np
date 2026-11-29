---
title: "How 3D Printing Made Robots Something You Can Build at Home"
date: "2025-12-04T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "3D printing", "RepRap", "InMoov", "SO-101", "open hardware", "home robots"]
excerpt: "A hobby printer replaced the machine shop for robot parts, and cheap serial-bus servos replaced the expensive motors. Together they made a $230 robot arm possible. Here is what printing changed, and what it still cannot do."
series: home-robots
seriesOrder: 2
use_featured_image: false
draft: false
comments: true
share: true
---

[Part 1](/robotics/brief-history-of-open-source-robots/) traced the price of an open-source robot from $400,000 down to a few hundred dollars. Software explains part of that fall. Most of the rest comes from two pieces of hardware a hobbyist can buy: a desktop 3D printer, and a small motor that reports its own position over a shared cable.

This post is about both, and about where printed robots stop working.

## A printer that prints itself

The desktop printer on which almost every hobby robot is now made started as an academic idea about self-copying machines.

Adrian Bowyer of the University of Bath [introduced the RepRap idea online in February 2004](https://reprap.org/wiki/About), and the project blog began in March 2005. The goal was a printer that could print the plastic parts needed to build another printer. A prototype [made its first part for use in itself in September 2006](https://reprap.org/wiki/ShowCase), and on 29 May 2008 Bowyer and Vik Olliver showed the first complete working child machine made by its parent. The designs were released under the GNU GPL.

Self-replication was never the point that mattered. What mattered was that the design was open, so other people copied it, changed it and sold kits. The commercial desktop printers that followed descend from that open design, and their price fell to a level where a hobbyist or a school can own one.

> [!TIP]
> **FDM**, fused deposition modelling, is the kind of printer RepRap made common: it melts a plastic filament and lays it down layer by layer. Nearly every printed robot in this series is designed for FDM printers and PLA or PETG plastic.

## What printing replaced

Before cheap printers, a custom robot part was a machined part. You drew a bracket, sent the drawing to a machine shop, and waited. A small shop might charge a setup fee before cutting the first piece, and anything injection-moulded needed a tool that only paid off over thousands of units.

| | Machined or moulded part | Printed part |
|---|---|---|
| Who makes it | A machine shop or factory | You, at home |
| Lead time | Days to weeks | Hours |
| Minimum order | Often a batch, or a mould | One |
| Cost of a design change | A new drawing, a new quote | Edit the file, print again |
| Sharing the design | Drawings, plus access to a shop | An STL file anyone can print |

The last row is the important one. When a part is an STL file (the standard 3D mesh format printers read), anyone in the world can make it the same day. That is what lets a robot spread the way software does.

## InMoov: a humanoid from a hobby printer

The project that proved this at full scale was [InMoov](https://inmoov.fr/project/), started in January 2012 by Gaël Langevin, a French sculptor and model maker. It is a life-size humanoid upper body, with hands, arms, head and torso, printed in pieces small enough for a standard printer bed and driven by hobby servos and Arduino boards. The designs are published under a [Creative Commons Attribution-NonCommercial licence](https://inmoov.fr/project/), and the site has a [build guide](https://inmoov.fr/build-yours/) and an [STL parts viewer](https://inmoov.fr/inmoov-stl-parts-viewer/).

<figure>
  <iframe src="https://www.youtube-nocookie.com/embed/D8KvCBOmXis" title="InMoov: The robot made with a 3D printer and controlled with Arduino" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
  <figcaption>InMoov, a life-size humanoid printed on a hobby printer. Video: <a href="https://www.youtube.com/watch?v=D8KvCBOmXis">Wevolver on YouTube</a>, linked from the <a href="https://inmoov.fr/project/">InMoov project page</a>.</figcaption>
</figure>

InMoov is not a useful home robot. Its hobby servos are weak and it has no learning stack. What it showed was that one person, with no lab, could publish a humanoid and have strangers around the world build copies of it.

## Printing alone did not do it

Printing made the body cheap. It did nothing for the motors, and motors are where a robot's money goes.

[Poppy](https://github.com/poppy-project/poppy-humanoid), the printed humanoid from Inria, shows the problem. Its README prices a full build at $8,000–9,000, and about 60% of that is its 25 Dynamixel servos. The plastic was almost free; the motors were not.

Two kinds of actuator (the motor, gearbox and sensor that move a joint) changed that.

**Cheap serial-bus servos.** A normal hobby servo takes one signal wire each and cannot tell you where it is. A serial-bus servo has an address and sits on a shared data line with the others. [LeRobot's SO-101 guide](https://huggingface.co/docs/lerobot/so101) puts it plainly: "Each motor is identified by a unique id on the bus." The controller can command every joint and read back its position over one daisy-chained cable, which is exactly what a learning robot needs to record demonstrations. The Feetech STS3215 used in the SO-101 costs [$13.89 each in the project's BOM](https://github.com/TheRobotStudio/SO-ARM100) (checked November 2026), and one arm needs six.

**Quasi-direct-drive actuators.** For legged and stronger robots, the trick is a large, cheap brushless motor with a small gear ratio, so the joint stays fast and can feel forces pushed back through it. [Stanford Doggo](https://arxiv.org/abs/1905.04254), described by its authors as "an open-source, quasi-direct-drive quadruped", cost under $3,000 this way. The [Open Dynamic Robot Initiative](https://open-dynamic-robot-initiative.github.io/) built its open quadrupeds around a "low cost and low complexity actuator module" of the same kind.

The result is the SO-101 arm: printed links, six $14 servos, a small controller board, and a [leader-plus-follower pair for $229.88 in parts](https://github.com/TheRobotStudio/SO-ARM100). The "leader" arm is the one you move by hand; the "follower" copies it, and the pair records what you did as training data. [Part 3](/robotics/open-source-household-robots-bom/) has the full parts list.

## What a printed robot cannot do

Printed plastic and hobby servos have hard limits. Anyone building for a real home should know them before starting.

- **Payload.** Small servos and plastic links lift very little. XLeRobot, the $660 dual-arm home robot built from SO-101 parts, documents a limit of about 1 kg per arm in its [documentation](https://xlerobot.readthedocs.io/en/latest/). That rules out a full kettle, a stack of plates, a laundry basket or a heavy pan.
- **Stiffness.** Plastic flexes. A printed arm bends a little under load and its gears have play (backlash), so the hand does not end up exactly where the code sent it. Learning methods can compensate for some of this, which is the story of [Part 4](/robotics/robot-learning-ai-shift/), but not all of it.
- **Heat.** PLA, the most common printing plastic, starts to soften at temperatures a hot pan or a dishwasher reaches. A printed gripper near a stove is a bad idea.
- **Wear.** Printed gears, bearing surfaces and clips wear out, and cheap servos run hot under constant load. Expect to reprint and replace parts, which is easy, and to do it often, which is the cost.
- **Water.** Hobby servos and controller boards are not sealed. Anything wet, which covers most of a kitchen and all of a bathroom, is outside what these robots should touch.

> [!WARNING]
> A printed arm is far lighter and weaker than an industrial one, which is part of its appeal at home. The same weakness means it should not handle anything hot, sharp or heavy. Treat payload figures as a ceiling, not a working load.

Where a home robot has to carry real weight, its builders reach for metal. TidyBot++, from Stanford and Princeton, is a mobile base built for robot learning in real homes, and its base alone has a [BOM of $5,379.63 and takes about ten hours to assemble](https://tidybot2.github.io/docs/bom). Compare that with the plastic robots above: the price jumps by an order of magnitude because the frame and drive are machined metal.

<figure>
  <iframe src="https://www.youtube-nocookie.com/embed/6MH7dhyIUdQ" title="TidyBot++: An Open-Source Holonomic Mobile Manipulator for Robot Learning" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>
  <figcaption>TidyBot++, an open-source mobile manipulator with a metal base, doing household tasks. Video: <a href="https://www.youtube.com/watch?v=6MH7dhyIUdQ">Jimmy Wu on YouTube</a>, from the <a href="https://tidybot2.github.io/">TidyBot++ project page</a>.</figcaption>
</figure>

The likely home robot of the next few years mixes both: a metal or aluminium-extrusion base that carries the weight, with printed arms, grippers and mounts on top that you can redesign in an evening.

## A design file is a pull request for hardware

The change I find most interesting as a software engineer is not the price. It is that robot hardware now works like an open-source codebase.

The SO-ARM100 repository holds printable files, a parts list and assembly notes under an Apache 2.0 licence. When someone designs a better gripper or a wrist camera mount, they publish the file and others print it the same day. Projects build on each other the way libraries do: LeKiwi puts an SO-101 arm on a wheeled base, and XLeRobot puts two of them on a different base. A bug report can be "this bracket cracks at the screw hole", and the fix is a new STL in the next commit.

Licences matter here as much as in software. InMoov's non-commercial licence keeps it a community project. The SO-101's Apache 2.0 licence lets companies sell kits, which is why you can now buy most of its parts as a bundle instead of sourcing each one.

Printing has not made robots good. It has made them cheap to try, cheap to change and easy to share, and in software those three things have tended to come before everything else.

## Build it

- **RepRap:** [project wiki](https://reprap.org/wiki/RepRap)
- **InMoov:** [project](https://inmoov.fr/project/) · [build guide](https://inmoov.fr/build-yours/) · [STL parts viewer](https://inmoov.fr/inmoov-stl-parts-viewer/)
- **Poppy Humanoid:** [repository, BOM and assembly docs](https://github.com/poppy-project/poppy-humanoid)
- **SO-101 arm:** [repository, STLs and BOM](https://github.com/TheRobotStudio/SO-ARM100) · [LeRobot assembly and calibration guide](https://huggingface.co/docs/lerobot/so101)
- **Mobile builds on SO-101:** [LeKiwi](https://github.com/SIGRobotics-UIUC/LeKiwi) · [XLeRobot](https://github.com/Vector-Wangel/XLeRobot) · [XLeRobot docs](https://xlerobot.readthedocs.io/en/latest/)
- **Stronger hardware:** [TidyBot++ BOM](https://tidybot2.github.io/docs/bom) · [Stanford Doggo](https://github.com/Nate711/StanfordDoggoProject) · [ODRI](https://github.com/open-dynamic-robot-initiative)
- **Compare them all:** [Part 3, open-source household robots with parts lists and costs](/robotics/open-source-household-robots-bom/)

Next: [Part 3 lists the household robots you can build today](/robotics/open-source-household-robots-bom/).
