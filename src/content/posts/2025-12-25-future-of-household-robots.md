---
title: "Household Robots in the Next Ten Years: Reading the Forecasts"
date: "2025-12-25T09:00:00+05:45"
last_modified_at: "2026-11-29T18:00:00+05:45"
directory: robotics
category: ["Robotics"]
categories: ["technical"]
tags: ["robotics", "home robots", "humanoids", "forecasts", "1X NEO", "Moravec's paradox"]
excerpt: "Who is forecasting household robots, what they sell, what the home robots on sale in 2026 can actually do, and three ways the next ten years could go."
series: home-robots
seriesOrder: 8
use_featured_image: false
draft: false
comments: true
share: true
---

Every forecast about home robots comes from someone, at a date, with something to sell. Before quoting a forecast, I want to know those three things. This last part of the series reads the forecasts that way, looks at the one humanoid you can order for a home today, and ends with what I think is realistic at home in the next few years. That last part is opinion, and I'll say so when I get there.

Everything here was checked on 29 November 2026.

## Who is forecasting, and what they sell

| Forecaster | Date | What they say | What they sell | Status of the figure |
|---|---|---|---|---|
| [Goldman Sachs Research](https://www.goldmansachs.com/insights/articles/the-global-market-for-robots-could-reach-38-billion-by-2035) | February 2024 | Humanoid robot market of **$38 billion by 2035**, with a bull case of up to $154 billion "should the hurdles of product design, use case, technology, affordability and wide public acceptance be completely overcome" | Investment banking and research for investors | Goldman's own article |
| Goldman Sachs Research, revision | September 2026 | 2035 shipments raised to about **6.5 million units** and the market to about **$138 billion** | Same | Reported by [24/7 Wall St.](https://247wallst.com/investing/2026/09/14/goldman-sachs-just-supercharged-its-humanoid-robot-prediction-5x-to-6-5-million-by-2035/) and [Humanoid Guide](https://humanoid.guide/goldman-raises-2035-humanoid-robot-forecast-to-6-5-million/); I could not read Goldman's report, so treat as **unconfirmed** |
| [IDTechEx](https://www.idtechex.com/en/research-report/humanoid-robots/1149) | 2026 | Average humanoid selling price falling from about **$114,700 (2024) to about $37,000 (2030)** | Paid market research reports | [IDTechEx's own research article](https://www.idtechex.com/en/research-article/humanoid-robots-show-roi-but-success-depends-on-effective-output/34724), 12 May 2026 |
| [1X](https://www.1x.tech/order) | October 2025 onward | NEO for US homes: **$20,000** to own or **$499 a month**, "US Deliveries start 2026" | The robot | 1X's own order page |

Two things stand out. Most of the big numbers are about humanoids in general, and nearly all early demand is in factories and warehouses, not homes. And the people with the most precise dates are the people selling the product.

## What you can order today

1X's NEO is the clearest test of where home robots stand in late 2026. It is a 1X product video, so it shows the product at its best.

<figure>
<iframe src="https://www.youtube-nocookie.com/embed/LTYMWadOW7c?controls=1" title="1X: NEO The Home Robot | Order Today" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<figcaption>1X's launch video for NEO. <a href="https://www.youtube.com/watch?v=LTYMWadOW7c">Watch on YouTube</a> · <a href="https://www.1x.tech/neo">NEO product page</a>.</figcaption>
</figure>

The order page is unusually frank about how NEO gets work done. "For complex tasks NEO doesn't know, an Expert from 1X can remotely supervise its actions at scheduled times to help it learn new abilities and get the job done." The product page says "NEO works autonomously by default." In practice, a person somewhere else may be driving the robot in your home through a VR headset. [Part 5](/robotics/why-home-robot-startups-teleoperate/) covers why companies do this.

The *Wall Street Journal*'s Joanna Stern spent time with NEO before launch, in a video published on 28 October 2025, to see, in the Journal's words, "how much it still requires a human operator's help." Her video is the best short look at the gap between the launch film and the machine.

<figure>
<iframe src="https://www.youtube-nocookie.com/embed/f3c4mQty_so?controls=1" title="WSJ: I Tried the First Humanoid Home Robot. It Got Weird." loading="lazy" style="width:100%;aspect-ratio:16/9;border:0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
<figcaption>The Wall Street Journal tests NEO. <a href="https://www.youtube.com/watch?v=f3c4mQty_so">Watch on YouTube</a> · <a href="https://www.wsj.com/tech/personal-tech/i-tried-the-robot-thats-coming-to-live-with-you-its-still-part-human-68515d44">Read the article</a> (paywalled).</figcaption>
</figure>

Since then 1X [opened a factory in Hayward, California](https://www.globenewswire.com/news-release/2026/04/30/3285118/0/en/1X-Opens-NEO-Factory.html) on 30 April 2026. As of 29 November 2026 I could not find a primary source confirming that NEO units have reached customers' homes. 1X still says deliveries start in 2026.

> [!NOTE]
> A teleoperated robot is not a failure. It is a working product with a person in the loop, and every operated hour can become training data ([Part 6](/robotics/robot-training-data/)). It does mean the robot in your living room is not yet the thing doing the thinking.

## Why the home is the hard case

In 1988 the roboticist Hans Moravec put the problem in one sentence. In *Mind Children* (Harvard University Press) he wrote that "it is comparatively easy to make computers exhibit adult-level performance in solving problems on intelligence tests or playing checkers, and difficult or impossible to give them the skills of a one-year-old when it comes to perception and mobility." This is now called **Moravec's paradox**: what is hard for people is often easy for machines, and the reverse.

Thirty-eight years later it still describes the gap. A model can pass a coding interview. A robot still struggles to pick up a sock it has never seen in a room it has never mapped. Three things make the home harder than a factory:

**The long tail.** A factory controls what the robot sees. A home has pets, children, loose cables, a wet floor, a bag left on the stairs. Each case is rare, but together they come up every day. The learning methods in [Part 4](/robotics/robot-learning-ai-shift/) handle common cases well and rare ones badly.

**Safety.** Industrial robots work behind fences or at slow speeds near trained staff. A home robot works next to a toddler with no fence at all. Strong enough to carry a laundry basket is strong enough to hurt someone.

**Reliability.** A dishwasher that works 95% of the time would be returned. A general robot that loads it correctly 95% of the time breaks a glass every few weeks. Households expect appliance-level reliability, and general robots are far from it.

## Three plausible paths

I don't know which of these will happen. They are not exclusive, and the next ten years will probably contain some of each.

### 1. Single-purpose machines keep winning

Robot vacuums, window robots and lawn mowers already work because each does one bounded task. In this path they get better arms and better maps, and a vacuum that can pick up socks is the big step. Nothing in the home looks like a humanoid. The open-source equivalents in [Part 3](/robotics/open-source-household-robots-bom/), such as OOMWOO and Valetudo for vacuums, follow the same logic.

### 2. Teleoperated helpers become a service

NEO's model spreads: you rent a robot, it does what it can alone, and an operator in another city does the rest at scheduled times. This is a labour market as much as a product. It raises the privacy questions from Part 5, and the job questions from [Part 7](/robotics/software-jobs-and-robot-adoption/), where the first effect of software automation was on entry-level hiring and the remaining work moved towards supervision.

### 3. A general robot arrives, later than promised

The data problem gets solved well enough, through some mix of teleoperation, human video and simulation, for one robot to handle most daily chores without help. Goldman's bull case assumes every hurdle is "completely overcome". That is the condition this path depends on, and nobody can put a date on it.

## What I think is realistic at home

*This section is my opinion, not a forecast.*

These are my expectations for the next few years, and I could easily be wrong.

- **What I expect to work:** one robot that tidies a single room, trained on its owner's demonstrations, on hardware like XLeRobot or LeKiwi from [Part 3](/robotics/open-source-household-robots-bom/). Picking up objects from the floor and putting them in a bin seems within reach of a hobby build.
- **What I don't expect:** a robot that cooks, handles knives, deals with anything wet or hot, or moves between rooms with door sills reliably on its own within that time.
- **What I am unsure about:** a robot that needs a stranger to operate a camera in the home. Read the data policy first.

What would change my mind:

- A home robot company publishing, or letting an independent reviewer measure, how many hours its robot works with no remote operator.
- An open model that learns a new household task from a handful of demonstrations and works in a home it has not seen.
- Prices for capable dual-arm mobile bases falling to what a good laptop costs, without the arms becoming toys.

## What doing less work could mean

The chores likely to go first are the ones already partly gone: floor cleaning, laundry washing, dishwashing. Each is a single-purpose machine. Next come the bounded tasks with a clear end state, such as picking up clutter, loading a machine, or fetching an item from another room. Cooking, caring for people and anything that needs judgement about a person's needs come last, if ever.

The software-jobs evidence in Part 7 is a reminder that time saved does not arrive evenly. Automation reached entry-level work first, and the people remaining spent more of their time supervising. At home that could mean less time scrubbing and more time training, checking and fixing the machine that scrubs. Whether that feels like freedom depends on how much you enjoy the second kind of work.

## Go deeper

**Forecasts and sources**
- [Goldman Sachs: The global market for robots could reach $38 billion by 2035](https://www.goldmansachs.com/insights/articles/the-global-market-for-robots-could-reach-38-billion-by-2035) (February 2024)
- [IDTechEx: Humanoid Robots 2026–2036](https://www.idtechex.com/en/research-report/humanoid-robots/1149) (paid report)
- [1X NEO](https://www.1x.tech/neo) and [order terms](https://www.1x.tech/order)
- Hans Moravec, *Mind Children: The Future of Robot and Human Intelligence* (Harvard University Press, 1988)

**Build it**
- [Part 3: Open-source household robots you can build](/robotics/open-source-household-robots-bom/) — parts lists, costs and repositories
- [XLeRobot](https://github.com/Vector-Wangel/XLeRobot) · [build docs](https://xlerobot.readthedocs.io/en/latest/)
- [LeKiwi](https://github.com/sigrobotics-uiuc/lekiwi)
- [TidyBot++](https://tidybot2.github.io/) · [BOM](https://tidybot2.github.io/docs/bom)

**The whole series**
- [Part 1: A brief history of open-source robots](/robotics/brief-history-of-open-source-robots/)
- [Part 2: How 3D printing made robots buildable at home](/robotics/3d-printing-and-open-source-robots/)
- [Part 4: Why robots started learning chores](/robotics/robot-learning-ai-shift/)
- [Part 5: Why home-robot startups still use remote control](/robotics/why-home-robot-startups-teleoperate/)
- [Part 6: The data problem in robotics](/robotics/robot-training-data/)
- [Part 7: What software engineering jobs can tell us about robots](/robotics/software-jobs-and-robot-adoption/)
