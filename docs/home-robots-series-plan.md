# Home Robots Series — Plan (2026-11-29)

Status: plan only. No posts written, no series registered, nothing committed.

## The series in one paragraph

A software engineer's guide to robots that help at home. It starts with how
open-source robots went from a $400,000 research machine to a $660 kit you
print yourself, lists what you can build today, then explains why the
companies selling home robots still drive them by remote control, what data
they are collecting, and what the last three years of software-engineering
jobs can and cannot tell us about what comes next.

- **Reader:** software engineers and makers who have not done robotics.
- **Reader's question:** "Can I build or buy a robot that helps at home, and
  how soon will that change my work and life?"
- **Author's angle:** I am a software engineer with a homelab and local GPUs,
  planning a build for a 3BHK flat. Parts 3 and 9 carry the first-hand material.

## Decisions for you

| # | Decision | Recommendation |
|---|---|---|
| D1 | Series slug and title | `home-robots` — "Robots at Home: Open Source, Data and What Comes Next" |
| D2 | `directory` (sets the URL, locked once published) | New `robotics` directory. Existing ones are `ai`, `homelab`, `technical-notes`, `audio`; `ai` is the fallback if you do not want a new section. |
| D3 | Length | Eight parts now; Part 9 (build log) only after you build something. |
| D4 | Cadence | Two posts a week, starting the week of 2026-12-07, finishing early January. |
| D5 | Part 7 stance | Present it as an analysis with stated limits, not a forecast. The evidence is contested (see Part 7). |

## Posts

Order is the reading order. Part 3 is the reference page the others link to
and the one most likely to draw search traffic.

| # | Working title | Slug | Primary keyword | Type | Words |
|---|---|---|---|---|---|
| 1 | From a $400,000 Lab Robot to a $660 Kit: A Brief History of Open-Source Robots | `brief-history-of-open-source-robots` | history of open source robots | Explainer, timeline | 1,800 |
| 2 | How 3D Printing Made Robots Something You Can Build at Home | `3d-printing-and-open-source-robots` | 3D printed open source robot | Explainer | 1,500 |
| 3 | Open-Source Household Robots You Can Build: Parts Lists, Costs and Source | `open-source-household-robots-bom` | open source home robot BOM | Reference list | 3,000 |
| 4 | Why Robots Started Learning Chores: The AI Shift Since 2023 | `robot-learning-ai-shift` | robot foundation models explained | Explainer | 1,800 |
| 5 | Why Home-Robot Startups Still Use Remote Control | `why-home-robot-startups-teleoperate` | teleoperated home robots | Analysis | 1,800 |
| 6 | The Data Problem in Robotics: Teleoperation, Human Video and Simulation | `robot-training-data` | robot training data | Explainer, comparison | 2,000 |
| 7 | What Software Engineering Jobs Can Tell Us About Robots | `software-jobs-and-robot-adoption` | AI software engineer jobs robots | Essay | 2,000 |
| 8 | Household Robots in the Next Ten Years | `future-of-household-robots` | future of household robots | Forecast review | 1,800 |
| 9 | (later) Building a Home Robot for a 3BHK Flat | `building-a-home-robot-3bhk` | build XLeRobot | Build log | — |

### Part 1 — Brief history of open-source robots

Opening: in 2010 Willow Garage gave eleven universities a PR2 that cost about
$400,000. In 2026 a dual-arm home robot has a parts list of about $660.

1. Before open source: robots as closed industrial products.
2. Shared software first: ROS (public repository November 2007, ROS 1.0 in
   January 2010) and the PR2 giveaway.
3. Cheaper platforms: TurtleBot, then hobby arms and quadrupeds.
4. Printed bodies: InMoov, Poppy (handed off to Part 2).
5. Research hardware goes open: Open Dynamic Robot Initiative, Stanford Doggo,
   ALOHA, Mobile ALOHA.
6. The current wave: SO-100/SO-101, LeRobot, LeKiwi, XLeRobot, Berkeley
   Humanoid Lite, Reachy Mini.
7. What changed each time: who could afford one, and who could modify one.

Visual: one timeline chart, cost on a log axis against year.

### Part 2 — The impact of 3D printing

1. RepRap: a printer designed to print its own parts, and why that mattered
   for robots.
2. What printing replaced: machined brackets, minimum order quantities, weeks
   of lead time.
3. The other half of the story: cheap serial-bus servos and quasi-direct-drive
   actuators. Printing alone did not do it.
4. What a printed robot cannot do: payload, heat, stiffness, wear. The 1 kg
   per arm limit on XLeRobot is the worked example.
5. What it did to collaboration: a design file is a pull request for hardware.

### Part 3 — Open-source household robots with BOM and source

The reference list. One table, then a short entry per project. Each entry has:
what it does at home, cost, where the BOM is, licence, build difficulty, and
status. Mark every figure with the date it was checked.

Groups:
- **Arms:** SO-101, OpenArm.
- **Mobile helpers:** LeKiwi, XLeRobot, Sourccey, TidyBot++, YOR.
- **Bases:** Arctos MX1.
- **Floor cleaning:** OOMWOO; Valetudo for commercial vacuums.
- **Companions and learning kits:** Reachy Mini, Open Mobile Manipulator.
- **Legged, for comparison:** Berkeley Humanoid Lite.
- **Software you run on them:** LeRobot, HomeRobot.

Close with "which one for which home": a single room, a multi-room flat with
door sills, and a budget above $5,000.

Gaps to state plainly: no open-hardware project found for window cleaning,
plant watering or cooking.

### Part 4 — The AI shift since 2023

1. The old way: hand-written motion plans for one object in one place.
2. Imitation learning that worked on cheap hardware: ALOHA and ACT, diffusion
   policies.
3. Vision-language-action models: RT-2, OpenVLA, π0, GR00T.
4. Why language models mattered to robots: a shared recipe (large model, large
   dataset) rather than shared weights.
5. What still fails: long tasks, new homes, anything wet, hot or sharp.
6. What this means for a hobbyist: 50–100 demonstrations per task, trained on
   a home GPU.

### Part 5 — Why home-robot startups teleoperate

1. What "teleoperated" means in a product you can pre-order (1X NEO at
   $20,000 is the example).
2. Three reasons: the robot cannot do the task alone yet, a remote operator is
   a working product today, and every operated hour is training data.
3. The job behind it: robot operators paid about $28–36 an hour.
4. Why the Bay Area: capital, the labs the founders came from, and the
   engineers. Counter-case to include: China's data-collection factories and
   hardware supply chain.
5. Privacy: a stranger operating a camera in your home.
6. The bet: deployment produces data, data produces autonomy.

### Part 6 — Robot training data

1. The gap: language models trained on the internet; robots have no
   equivalent archive of actions.
2. Teleoperation: best quality, $28–60 per operator hour, about $20,000 per
   ALOHA station.
3. Human video: EgoMimic (2024), EgoScale (20,854 hours), HumanScale (5,000
   hours of human video against the same amount of robot data).
4. Handheld rigs such as UMI: no robot needed, but hands are not grippers.
5. Simulation and synthetic data.
6. Open datasets: Open X-Embodiment, DROID, the LeRobot hub.
7. What a home builder contributes: your own demonstrations, shared.

Visual: comparison table of the four data sources by cost, scale and the gap
to a real robot.

### Part 7 — Software jobs as a signal for robots

The question: software was the first profession to be reshaped by AI. Does
that tell us how fast robots will change physical work?

1. What the data shows: employment for developers aged 22–25 down about 20%
   from 2024; experienced developers show no comparable drop; postings up
   about 15% since early 2025.
2. What is disputed: LinkedIn and others attribute much of it to interest
   rates and the 2021–22 hiring peak.
3. Why software went first: the training data already existed, output is
   checked by a compiler and tests, and shipping costs nothing.
4. Why robots differ on each point: no data archive, no test suite for a
   kitchen, and every unit costs money to make.
5. What does carry over: juniors are affected before seniors, tasks change
   before jobs disappear, and supervision becomes the work.
6. What you can and cannot predict from this.

Rule for this post: every employment figure comes from the primary study, not
a news summary.

### Part 8 — Household robots in the next ten years

1. What the forecasts say: most analysts place real home adoption after 2030;
   Meticulous Next says 2031–2034.
2. Price: average humanoid cost projected to fall from $114,700 (2024) to
   $37,000 (2030); consumer models already below $6,000.
3. What blocks the home specifically: the long tail of situations, safety,
   reliability.
4. Three plausible paths: single-purpose machines keep winning; teleoperated
   helpers become a service; a general robot arrives late.
5. What I expect in my own flat, and what would change my mind.
6. Humans doing less work: which chores go first, and what that frees up.

## Internal links

- Every post links to Part 3 where it names a project.
- 1 → 2 → 3 follow the hardware story; 4 → 5 → 6 follow the learning story;
  7 and 8 draw on both.
- Outbound to existing posts: the homelab series (GPU hosts used for
  training), `running-ai-yourself` (inference and memory), and
  `2026-11-28-same-task-five-agent-harnesses` from Part 7.

## Research bank

Found on 2026-11-29. "Primary" means the project or paper itself; everything
else needs the primary source before it is quoted.

### Checked against a primary or project page
- XLeRobot: about $660 tethered; 1 kg per arm limit — https://github.com/Vector-Wangel/XLeRobot · https://xlerobot.readthedocs.io/en/latest/
- XLeRobot with onboard compute: under $1,300 (preprint) — https://arxiv.org/abs/2603.09051
- LeKiwi: three omni-wheel base, printable STLs — https://github.com/sigrobotics-uiuc/lekiwi
- TidyBot++ base: $5,379.63, about 10 hours to assemble — https://tidybot2.github.io/docs/bom
- YOR: BOM under $10,000 (preprint) — https://arxiv.org/abs/2602.11150
- OOMWOO: Apache 2.0, v0 stage — https://github.com/makers-pet/oomwoo/wiki
- Reachy Mini: $399 and $499 — https://huggingface.co/blog/reachy-mini
- HomeRobot: MIT licence — https://github.com/facebookresearch/home-robot
- EgoMimic — https://arxiv.org/abs/2410.24221
- EgoScale, 20,854 hours — https://arxiv.org/abs/2602.16710
- HumanScale — https://arxiv.org/abs/2606.20521
- HumanEgo — https://arxiv.org/abs/2605.24934
- ROS history — https://spectrum.ieee.org/amp/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system-2650276292

### Secondary only — find the primary before quoting
- PR2 price of $400,000 and the eleven-university programme (Red Hat, The Construct).
- Sourccey open-source date and repository status — https://www.opensourceforu.com/2026/08/sourccey-brings-open-source-robotics-home/
- OpenArm kit price of $3,240 and its licence (third-party database).
- Operator pay of $28–36 an hour at 1X; $32 an hour at Figure (job boards).
- Teleoperation cost of $28–60 per hour (vendor blog).
- Stanford/ADP: ages 22–25 in exposed occupations 19% below less-exposed peers (August 2026 revision).
- Stanford AI Index 2026: developers aged 22–25 down nearly 20% from 2024.
- IZA paper: 14–15% relative decline in junior developer vacancies.
- Harvard: junior employment at adopting firms down about 9% over six quarters.
- LinkedIn February 2026 report on macro causes.
- IDTechEx: $114,700 to $37,000; home deployment after 2030.
- ABI Research: home humanoid market above $170 million by 2030.
- 1X NEO at $20,000.

### Not yet researched
- Dates for RepRap, TurtleBot, InMoov, Poppy, Open Dynamic Robot Initiative,
  ALOHA, Mobile ALOHA, SO-100, LeRobot.
- Sizes of Open X-Embodiment and DROID.
- Where the home-robot companies are based, and China's data-collection
  centres (Part 5 depends on this).
- Physical Intelligence, Sunday Robotics and Figure data strategies.
- Anthropic Economic Index figures for software work.
- Moravec's paradox: original source and a fair statement of it.

## Repo steps when writing starts

1. Add the series to `src/data/series.ts`.
2. Posts as `src/content/posts/YYYY-MM-DD-<slug>.md` with `directory`,
   `series`, `seriesOrder`, and `draft: true` until reviewed.
3. Covers under `public/images/blog/<series>/<slug>/` per
   `docs/agents/recipes.md`.
4. Charts: Part 1 timeline, Part 3 cost table, Part 6 data comparison.
