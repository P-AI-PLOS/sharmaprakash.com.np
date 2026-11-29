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
    slug: "body",
    title: "On the body",
    lede: "Glasses, voices and thought.",
    items: [
      {
        title: "Glasses that see, and a voice only I hear",
        body: "Glasses with a small display and a speaker by the ear are already on sale, and about one in seven smart glasses shipped in 2026 has a screen. An assistant that sees what I see is enough for most of what I would ask of it.",
        kind: "hunch",
        horizon: "On sale now, common by 2030",
        revised: "November 2026",
        links: [
          { label: "IDC on the 2026 glasses market", href: "https://www.idc.com/resource-center/blog/meta-connect-2026-more-glasses-on-more-faces/" },
        ],
      },
      {
        title: "Thinking at my glasses, without surgery",
        body: "The missing piece is input. A wrist band that reads small finger movements already ships with one pair of display glasses. Sensors that catch words I mouth without sound are still in the lab, and will feel close to thought long before anything goes in my head.",
        kind: "hunch",
        horizon: "Wrist band now, silent speech 2030s",
        revised: "November 2026",
      },
      {
        title: "Recall on demand",
        body: "Live captions and translation in the lens exist today. Next comes who this person is and what we agreed last time. Two people wearing them can message each other in silence, which is as close to telepathy as I expect to get.",
        kind: "wish",
        horizon: "Translation now, recall 2030s",
        revised: "November 2026",
      },
      {
        title: "Implants come last",
        body: "About thirty people have a Neuralink implant as of late 2026, all in medical trials, and it helps paralysed people move a cursor. For everyone else the trade is surgery for a faster keyboard, so I expect implants to stay medical while glasses do the everyday job.",
        kind: "hunch",
        horizon: "2040s or later",
        revised: "November 2026",
        links: [
          { label: "Fortune on the brain-implant race", href: "https://fortune.com/2026/11/21/elon-musk-neuralink-synchron-brain-implant-race-ai-mental-privacy/" },
        ],
      },
      {
        title: "Everyone is recording",
        body: "A device that sees and hears my whole day also sees and hears everyone near me, and they will not know when. Shipments of AI glasses more than tripled in the first half of 2026.",
        kind: "worry",
        horizon: "Already started",
        revised: "November 2026",
        links: [
          { label: "Counterpoint figures, via Technology.org", href: "https://www.technology.org/2026/11/12/smart-glasses-boom-display-less-ai-glasses-2026/" },
        ],
      },
    ],
  },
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
        title: "Chores become someone's remote job",
        body: "This has started. Operators in Manila pilot shelf-stacking robots in Japanese shops, and workers in India film their own chores with head cameras to train robots. My guess is that the same arrangement reaches ordinary homes as a monthly service well before the robot can work alone.",
        kind: "hunch",
        horizon: "Already started",
        revised: "November 2026",
        links: [
          { label: "Why startups use remote control", href: "/robotics/why-home-robot-startups-teleoperate/" },
          { label: "Rest of World on Manila's robot pilots", href: "https://restofworld.org/2025/philippines-offshoring-automation-tech-jobs/" },
          { label: "AFP on India's head-camera workers", href: "https://www.tbsnews.net/world/south-asia/indian-workers-film-everyday-tasks-train-ai-powered-robots-1581536" },
        ],
      },
    ],
  },
  {
    slug: "care",
    title: "In the clinic and the classroom",
    lede: "Care and learning.",
    items: [
      {
        title: "A first opinion from a phone",
        body: "Where doctors are hours away, a phone that can look at a rash, listen to a cough and read a lab report gives people a first opinion they never had. Research apps exist, but most poorer countries have no rules yet for approving them, so I expect this to be slow. It decides who needs the journey to a hospital. It does not replace the doctor at the end of it.",
        kind: "wish",
        horizon: "Late 2030s",
        revised: "November 2026",
      },
      {
        title: "A memory for people who are losing theirs",
        body: "For someone with Alzheimer's, glasses could say quietly who just walked in, what they came to the kitchen for, and whether they have taken today's medicine. It would not treat the disease. It might give back some independence, and some ease for the family.",
        kind: "wish",
        horizon: "2030s",
        revised: "November 2026",
      },
      {
        title: "Help with ageing parents",
        body: "Reminders, fall alerts and a daily check-in come first, because they need only a camera and a voice. A robot that can help someone out of a chair comes much later.",
        kind: "hunch",
        horizon: "Alerts now, lifting 2040s",
        revised: "November 2026",
      },
      {
        title: "A patient tutor for every child",
        body: "One that explains the same idea five different ways without sighing, in the child's own language. The tools exist, but in a two-year trial in 18 Tennessee schools the AI tutor added nothing over ordinary practice, mostly because children rarely used it. The hard part is getting a child to ask.",
        kind: "wish",
        horizon: "2030s",
        revised: "November 2026",
        links: [
          { label: "The Khanmigo school trial", href: "https://edworkingpapers.com/ai26-1551" },
        ],
      },
      {
        title: "School stops being about answers",
        body: "When every answer is free, school is for the things that are not: working with other people, making something real, and knowing when the machine is wrong. I worry about children who never have to struggle with a hard problem.",
        kind: "worry",
        horizon: "2030s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "work",
    title: "At work",
    lede: "Software, security and how people earn.",
    items: [
      {
        title: "Routine software comes from agent teams",
        body: "My guess is that a product team becomes a few people who decide what to build and check what came back. My own attempt only finishes work when a coding agent does the writing, so I hold this one loosely.",
        kind: "hunch",
        horizon: "Early 2030s",
        revised: "November 2026",
        links: [
          { label: "Running an agent factory", href: "/series/hermes-agent-factory/" },
        ],
      },
      {
        title: "Agents fix bugs as fast as agents find them",
        body: "It took about nineteen years, from 1999 to 2018, to publish the first 100,000 CVEs, the public list of known software flaws. 2026 passed 100,000 on its own by mid-November, and AI-assisted bug hunting is one stated reason. Fixing lags: in one 2026 study only about a quarter of AI-written patches fully fixed the flaw without breaking something. I expect that gap to close, with an agent patching before release while another keeps finding more.",
        kind: "hunch",
        horizon: "Finding now, reliable fixing by 2030",
        revised: "November 2026",
        links: [
          { label: "CVE counts by year", href: "https://www.vulneraibility.com/cve-statistics" },
          { label: "FIRST's 2026 forecast", href: "https://www.helpnetsecurity.com/2026/06/15/first-2026-cve-forecast/" },
          { label: "1Password's patch study", href: "https://www.helpnetsecurity.com/2026/08/06/1password-ai-generated-vulnerability-patches/" },
        ],
      },
      {
        title: "Nobody learns the craft the slow way",
        body: "If juniors start by supervising agents, I do not know where the next seniors come from. Software will find out first, and every other profession will be watching.",
        kind: "worry",
        horizon: "Already started",
        revised: "November 2026",
        links: [
          { label: "What software jobs tell us", href: "/robotics/software-jobs-and-robot-adoption/" },
        ],
      },
      {
        title: "One person, a whole company",
        body: "With agents doing the routine work, one person can run what used to need a team. Solo-founded startups rose from about 24% to 36% of new startups between 2019 and mid-2025. I expect many more small businesses, and people paid for judgement and trust more than for hours.",
        kind: "hunch",
        horizon: "Already started",
        revised: "November 2026",
        links: [
          { label: "Fortune on solo founders", href: "https://fortune.com/2026/05/18/solo-founders-ai-automation-entire-teams-entrepreneurs/" },
        ],
      },
      {
        title: "The gains go to whoever owns the machines",
        body: "If the work is done by models and robots that a few companies own, the money follows them unless something changes.",
        kind: "worry",
        horizon: "2030s",
        revised: "November 2026",
      },
      {
        title: "Less work, not no work",
        body: "A shorter week, with the hours that remain spent deciding and checking. In a US survey, 22% of employers offered a four-day week in 2024, up from 14% two years earlier. The machines do the typing and the lifting.",
        kind: "wish",
        horizon: "2030s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "road",
    title: "On the road",
    lede: "Cars, deliveries and streets.",
    items: [
      {
        title: "Driving becomes a hobby",
        body: "Driverless taxis already carry paying passengers in a growing list of American, Chinese and Gulf cities. Where they work, owning a car starts to feel like owning a horse: something you do because you enjoy it. I found none running in South Asia, and Kathmandu traffic will be one of the last problems they solve.",
        kind: "hunch",
        horizon: "2030s in rich cities, much later here",
        revised: "November 2026",
      },
      {
        title: "Deliveries stop needing a driver",
        body: "Parcels and groceries move first, because a box does not mind a slow, cautious vehicle. One drone operator passed two million deliveries in January 2026. The delivery rider's job changes before the taxi driver's does.",
        kind: "hunch",
        horizon: "Started in US suburbs, 2030s elsewhere",
        revised: "November 2026",
        links: [
          { label: "Fortune on the drone delivery race", href: "https://fortune.com/2026/08/21/amazon-uber-doordash-walmart-drone-delivery-wars/" },
        ],
      },
      {
        title: "Streets get their parking back",
        body: "If fewer people own cars, the space they sit in for most of the day can become footpaths, trees and shops.",
        kind: "wish",
        horizon: "2040s",
        revised: "November 2026",
      },
    ],
  },
  {
    slug: "nepal",
    title: "From Nepal",
    lede: "A small country between two large builders.",
    items: [
      {
        title: "Work comes to people",
        body: "Nepal sends its workers abroad. If more work can be done from a laptop, or through a robot in another country, some of them can earn that income from home.",
        kind: "wish",
        horizon: "2030s",
        revised: "November 2026",
      },
      {
        title: "Buying from both neighbours",
        body: "A country this size will not build its own chips or humanoids. It will buy from China and India, and what it can own is the software, the data and the people who know how to adapt them.",
        kind: "hunch",
        horizon: "2030s",
        revised: "November 2026",
      },
      {
        title: "Open source is how small countries keep up",
        body: "A design anyone can download and a model anyone can run matter more here than in places that can afford the closed version.",
        kind: "hunch",
        horizon: "By 2030",
        revised: "November 2026",
        links: [
          { label: "How 3D printing changed robots", href: "/robotics/3d-printing-and-open-source-robots/" },
        ],
      },
    ],
  },
  {
    slug: "world",
    title: "Around the world and above it",
    lede: "Who builds it, and where it runs.",
    items: [
      {
        title: "Every country wants its own",
        body: "Most robots and chips are built in Asia today. I expect that to spread out, not concentrate: Japan has announced a home-grown AI model and a target of ten million AI robots by 2040, and Britain has published a plan for its own AI hardware. Countries will pay more to build at home what they once imported.",
        kind: "hunch",
        horizon: "2030s",
        revised: "November 2026",
        links: [
          { label: "UK AI Hardware Plan", href: "https://www.gov.uk/government/publications/uk-ai-hardware-plan/uk-ai-hardware-plan" },
          { label: "Japan's AI and robot plan (AFP)", href: "https://www.khaleejtimes.com/business/tech/japan-plans-sovereign-ai-model-10-million-ai-robots-by-2040" },
        ],
      },
      {
        title: "Hardware gets a pull-request culture",
        body: "Printed parts and open parts lists let strangers improve a robot the way they improve a library. The designs I can build at home in 2026 are the early version of that.",
        kind: "hunch",
        horizon: "Already started",
        revised: "November 2026",
      },
      {
        title: "A connection in every valley",
        body: "Satellite internet reaches the places cables never will. Starlink already serves Bhutan, Bangladesh and Sri Lanka. In Nepal it had no licence as of October 2026, held up by a rule capping foreign ownership at 80%. The wish is a price a village school can pay.",
        kind: "wish",
        horizon: "Neighbours now, Nepal once licensed",
        revised: "November 2026",
        links: [
          { label: "Kathmandu Post on Starlink in Nepal", href: "https://ekantipur.com/business/2026/07/10/en/starlink-attempts-to-enter-nepal-via-bangladesh-policy-hurdles-remain-49-29.html" },
        ],
      },
      {
        title: "Server farms in sunlight",
        body: "Solar power in orbit is constant and nobody lives next door. A first test satellite has flown with a data-centre GPU, and Google plans prototypes by early 2027. I expect it to work technically and take much longer to make economic sense.",
        kind: "hunch",
        horizon: "2040s",
        revised: "November 2026",
        links: [
          { label: "Space data centres explained", href: "https://www.fierce-network.com/cloud/space-data-centers-starcloud-spacex-and-project-suncatcher-explained" },
        ],
      },
    ],
  },
];

/** Newest first. Add a line whenever a view changes. */
export const daydreamRevisions: { date: string; note: string }[] = [
  { date: "29 November 2026", note: "Horizons re-set against what is already happening: glasses, wrist input, solo companies, drone delivery and bug-finding moved earlier; AI tutors and phone diagnosis moved later." },
  { date: "29 November 2026", note: "Seven sections instead of ten: security and earning folded into At work, orbit into Around the world, clinic and classroom combined. Added care, learning, earning and From Nepal." },
  { date: "29 November 2026", note: "Reordered from the body outwards. Remote chores moved to \"already started\". Rockets dropped; added deliveries, streets, satellite internet and orbital data centres. \"Asia builds the bodies\" became \"Every country wants its own\"." },
  { date: "29 November 2026", note: "On the body: split glasses into output and input, added recall, a memory aid for people with Alzheimer's, and a worry about recording." },
  { date: "29 November 2026", note: "First version." },
];
