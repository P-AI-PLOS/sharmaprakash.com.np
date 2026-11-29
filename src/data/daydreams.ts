/**
 * Daydreams: how I think the future might go. Rendered at /future/.
 *
 * This is speculation for fun, not advice or forecasting. To change a view,
 * edit the entry, set `revised`, and add a line to `revisions` so the page
 * keeps a record of how my thinking moved. No code change needed.
 */

/** hunch = I think this happens. wish = I want this. worry = I hope I'm wrong. */
export type DaydreamKind = "hunch" | "wish" | "worry";

export interface Daydream {
  title: string;
  body: string;
  kind: DaydreamKind;
  horizon: string; // free-form, e.g. "By 2030" or "2040s"
  revised: string; // free-form, e.g. "November 2026"
  links?: { label: string; href: string }[];
}

export interface DaydreamTheme {
  slug: string;
  title: string;
  lede: string;
  items: Daydream[];
}

export const daydreamKinds: Record<DaydreamKind, { label: string; meaning: string }> = {
  hunch: { label: "Hunch", meaning: "I think this happens." },
  wish: { label: "Wish", meaning: "I want this to happen." },
  worry: { label: "Worry", meaning: "I hope I am wrong." },
};

export const daydreamThemes: DaydreamTheme[] = [
  {
    slug: "home",
    title: "At home",
    lede: "Robots and chores.",
    items: [
      {
        title: "My first useful robot is one I build",
        body: "It tidies one room. It picks things off the floor and puts them in a bin, trained on my own demonstrations. A helper that cooks dinner is much further away than the launch videos suggest.",
        kind: "hunch",
        horizon: "By 2030",
        revised: "November 2026",
        links: [
          { label: "Robots you can build today", href: "/robotics/open-source-household-robots-bom/" },
          { label: "The next ten years", href: "/robotics/future-of-household-robots/" },
        ],
      },
      {
        title: "Chores arrive as a subscription",
        body: "Before a robot does the dishes on its own, a person far away does them through the robot, and you pay monthly. Many people will accept a camera in the kitchen for that. I am not sure I will.",
        kind: "hunch",
        horizon: "Early 2030s",
        revised: "November 2026",
        links: [{ label: "Why startups use remote control", href: "/robotics/why-home-robot-startups-teleoperate/" }],
      },
    ],
  },
  {
    slug: "work",
    title: "At work",
    lede: "Software factories and what people do in them.",
    items: [
      {
        title: "Routine software comes from agent teams",
        body: "My guess is that a product team becomes a few people who decide what to build and check what came back. My own attempt only finishes work when a coding agent does the writing, so I hold this one loosely.",
        kind: "hunch",
        horizon: "Early 2030s",
        revised: "November 2026",
        links: [{ label: "Running an agent factory", href: "/series/hermes-agent-factory/" }],
      },
      {
        title: "Nobody learns the craft the slow way",
        body: "If juniors start by supervising agents, I do not know where the next seniors come from. Software will find out first, and every other profession will be watching.",
        kind: "worry",
        horizon: "Already started",
        revised: "November 2026",
        links: [{ label: "What software jobs tell us", href: "/robotics/software-jobs-and-robot-adoption/" }],
      },
      {
        title: "Less work, not no work",
        body: "A shorter week, with the hours that remain spent deciding and checking. The machines do the typing and the lifting.",
        kind: "wish",
        horizon: "2040s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "move",
    title: "On the road and above it",
    lede: "Cars and rockets.",
    items: [
      {
        title: "Driving becomes a hobby",
        body: "Where robotaxis work, owning a car starts to feel like owning a horse: something you do because you enjoy it. Kathmandu traffic will be one of the last problems they solve.",
        kind: "hunch",
        horizon: "2040s",
        revised: "November 2026",
      },
      {
        title: "Cheap rockets matter most on the ground",
        body: "When launch is cheap, the interesting products are down here: a connection in every valley, better weather and crop data, maps that are a day old and not a year old.",
        kind: "wish",
        horizon: "2030s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "body",
    title: "On the body",
    lede: "Tech enhancements.",
    items: [
      {
        title: "Glasses long before implants",
        body: "An assistant that sees what I see and speaks in my ear arrives first and is enough for most people. Implants stay medical for decades, and they should.",
        kind: "hunch",
        horizon: "2030s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "built",
    title: "Where it gets built",
    lede: "Hardware, software and the Asia advantage.",
    items: [
      {
        title: "Hardware gets a pull-request culture",
        body: "Printed parts and open parts lists let strangers improve a robot the way they improve a library. The designs I can build at home in 2026 are the early version of that.",
        kind: "hunch",
        horizon: "By 2030",
        revised: "November 2026",
        links: [{ label: "How 3D printing changed robots", href: "/robotics/3d-printing-and-open-source-robots/" }],
      },
      {
        title: "Asia builds the bodies",
        body: "Whoever makes motors, batteries and robots cheaply also collects the most robot data. Those factories are in Asia. The software story is told from California, but the hardware story is not.",
        kind: "hunch",
        horizon: "2030s",
        revised: "November 2026",
        links: [{ label: "The China counter-case", href: "/robotics/why-home-robot-startups-teleoperate/" }],
      },
    ],
  },
];

/** Newest first. Add a line whenever a view changes. */
export const daydreamRevisions: { date: string; note: string }[] = [
  { date: "29 November 2026", note: "First version." },
];
