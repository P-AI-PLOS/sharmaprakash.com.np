/**
 * Registry of multi-part essay series. The `series` slug in a post's
 * frontmatter must match a key here for the series chrome (SeriesNavStrip,
 * SeriesContinueBlock) to render.
 *
 * To start a new series:
 *   1. Add an entry here.
 *   2. Set `series: <slug>` + `seriesOrder: N` on each post.
 */
export interface SeriesMeta {
  title: string;
  description: string;
  cover: string;
  /**
   * Optional hero media for the series landing page. When set, it replaces
   * the cover image in the hero. Series without it render exactly as before.
   * Video files must stay on the original host (no re-hosting).
   */
  feature?: SeriesFeature;
}

export interface SeriesFeature {
  /** Direct video file URL on the project's own host, or a YouTube video ID. */
  video?: string;
  youtubeId?: string;
  /** Poster or still image (also used alone when no video is given). */
  image?: string;
  alt: string;
  caption: string;
  creditLabel: string;
  creditHref: string;
}

export const seriesRegistry: Record<string, SeriesMeta> = {
  "choosing-a-crm-model": {
    title: "Choosing a Model for a CRM",
    description:
      "Two parts on picking an AI model for meeting summaries and tasks: what public benchmarks can and cannot tell you, then what a small test on 18 invented meetings showed.",
    cover: "/images/blog/ai/four-models-18-invented-meetings.png",
  },
  "home-robots": {
    title: "Robots at Home: Open Source, Data and What Comes Next",
    description:
      "An eight-part guide for software engineers and makers: how open-source robots went from a $400,000 lab machine to a kit you print yourself, which household robots you can build today with parts lists and source, why home-robot startups still drive them by remote control, the training data they are collecting, and what software-engineering jobs can and cannot tell us about what comes next.",
    cover: "/images/blog/series/home-robots.png",
    feature: {
      video: "https://tidybot2.github.io/videos/autonomous/IMG_0598-2x.mp4",
      image: "/images/blog/series/home-robots.png",
      alt: "TidyBot++ mobile robot autonomously loading a dishwasher",
      caption: "TidyBot++ loading a dishwasher on its own, after learning from phone-teleoperated demonstrations (2× speed). Video and photo: TidyBot++ project, CC BY-SA 4.0.",
      creditLabel: "tidybot2.github.io",
      creditHref: "https://tidybot2.github.io/",
    },
  },
  "building-my-homelab": {
    title: "Building My Homelab",
    description:
      "Inside my home infrastructure: the hardware, network topology, storage and virtual machines, followed by the move to 10G networking and two Minisforum XCP-ng hosts.",
    cover: "/images/blog/series/building-my-homelab.png",
  },
  "hermes-agent-factory": {
    title: "Running a Hermes Agent Factory",
    description:
      "Four Hermes instances on one model, kept apart by their harnesses: why agents are more than scheduled prompts, how engineering, product, growth and a personal assistant stay in their lanes, steering work from shared rooms, one skill registry for every harness, and the assistant-only calendar and inbox work.",
    cover: "/images/blog/series/hermes-agent-factory.png",
  },
  "campsite-for-agents": {
    title: "Campsite for Agents: Self-Hosting a Team Chat for AI Coworkers",
    description:
      "A five-part series on running Campsite, an open-sourced Slack alternative with an MCP server, in my homelab so AI agents can post and read alongside people: why self-host, where it runs, deploying it with Kamal, the move from MySQL to PostgreSQL with Patroni HA, and how coding agents did much of the work.",
    cover: "/images/blog/series/campsite-for-agents.png",
  },
  "local-ai-toolkit": {
    title: "Local AI Toolkit: Runtimes, GPU Backends, and Model Files",
    description:
      "Practical primers on choosing llama.cpp, vLLM, or LM Studio; understanding CUDA, ROCm, Vulkan, and Metal; and reading GGUF, quantization, dense-model, and MoE labels, plus a look at sharing one DGX Spark endpoint. A companion to the standalone model-architecture guide and Running AI Yourself.",
    cover: "/images/blog/series/local-ai-toolkit.png",
  },
  "local-model-benchmarks": {
    title: "Local Model Benchmarks: New Models on a Mini PC",
    description:
      "A running log of local models on Shuri, a Minisforum mini PC with a Radeon 780M. Every few weeks a new model arrives; each one gets the same llama-bench command, the same reading and writing measurements, and a plain verdict on whether it replaces the one that runs today.",
    cover: "/images/blog/series/local-model-benchmarks.png",
  },
  "running-ai-yourself": {
    title: "Running AI Yourself: Where the Time and Memory Go",
    description:
      "Six practical explainers following a coding assistant from its first repository question to a shared local service: inference, memory budgets, PCIe topology, prompt caching, scheduling, and hardware placement.",
    cover: "/images/blog/series/running-ai-yourself.png",
  },
  "homelab-music": {
    title: "Running My Own Music Stack",
    description:
      "A self-hosted music setup with no subscription that keeps the fun parts of streaming: finding new songs, sounds-like-this mixes, listening stats and music that goes offline. Part 1 explains why I left Spotify and how I use the stack; the other four cover the lossless library, the Rockbox iPod, listening history and stats, and AudioMuse.",
    cover: "/images/blog/series/homelab-music.png",
  },
  "pocket-hi-fi": {
    title: "Headphones and Digital Audio: Reference Notes",
    description:
      "Concise references on audio formats, headphone tuning, fit, measurements and source compatibility. Price snapshots and buying shortlists are dated separately from the guides.",
    cover: "/images/blog/series/pocket-hi-fi.png",
  },
  "agent-ready-react": {
    title: "Agent-ready React",
    description:
      "An ongoing series on making legacy React codebases ready for AI coding agents — from CLAUDE.md and rules to hooks, subagents, and skills.",
    cover: "/images/blog/series/agent-ready-react.png",
  },
  "ai-coding-setup": {
    title: "Configure Your AI Coding Environment",
    description:
      "A five-part guide to setting up your .claude folder, CLAUDE.md, hooks, permissions, and cross-tool configuration — the prerequisite for every other agentic workflow.",
    cover: "/images/blog/series/ai-coding-setup.png",
  },
  "parallel-developer": {
    title: "The Parallel Developer",
    description:
      "An eight-part series on running multiple features in flight with git worktrees, OpenSpec, Beads, AI agents, and OpenGSD — from the first disciplined phase loop to safely operating concurrent workstreams.",
    cover: "/images/blog/series/parallel-developer.png",
  },
  "ai-tooling": {
    title: "AI Tooling for Developers",
    description:
      "A seven-part guide to the agent ecosystem beyond your coding IDE — MCP vs CLI tradeoffs, Jira/Notion integrations, release note automation, Paperclip, OpenClaw, and Hermes.",
    cover: "/images/blog/series/ai-tooling.png",
  },
  "ai-stack": {
    title: "Choosing Your AI Stack",
    description:
      "A six-part series on picking models, pricing models, and building workflows that aren't locked to any single provider.",
    cover: "/images/blog/series/ai-stack.png",
  },
  "uv-2026": {
    title: "uv: the 2026 Python toolchain",
    description:
      "A six-part series on uv — why it replaces pip, venv, pyenv, pipx, and pip-tools; how to start a new Python project in 2026; and a pragmatic migration path that keeps requirements.txt where it earns its keep.",
    cover: "/images/blog/series/uv-2026.png",
  },
  "python-monorepo-2026": {
    title: "Python Monorepos in 2026",
    description:
      "A five-part series on building Python monorepos with uv workspaces — package boundaries, Pydantic-to-TypeScript shared schemas, a Vite + React frontend co-living with FastAPI, and CI that scales.",
    cover: "/images/blog/series/python-monorepo-2026.png",
  },
  greenfield: {
    title: "Greenfield",
    description:
      "Engineering, AI, and the businesses we build from scratch. Solo-narrated essay episodes on the rules, layers, and judgment calls behind working with coding agents in real codebases.",
    cover: "/images/blog/series/greenfield.png",
  },
  "clipdex": {
    title: "Building an AI Podcast Index",
    description:
      "An eight-part build-along: a locally-running tool that ingests a YouTube podcast channel, extracts guests and topics, lets you clip-search by intent, and generates questions for future episodes — using uv, FastAPI, Vite + React, and a provider-switchable LLM client.",
    cover: "/images/blog/series/clipdex.png",
  },
  "agile-first-principles": {
    title: "Agile from First Principles",
    description:
      "A nine-part series on agile as reasoning rather than ritual — rereading the manifesto's four values and twelve principles as engineering advice, running fully agile without Scrum or Kanban, cleaning up a rotten backlog, documented product stories (the FBI's Sentinel, the Spotify model, Cyberpunk 2077, Healthcare.gov) that show the principles doing actual work, a full autopsy of the daily standup, and what agile's constraints become when AI agents make implementation cheap.",
    cover: "/images/blog/series/agile-first-principles.png",
  },
  "innovation-from-within": {
    title: "Innovation From Within",
    description:
      "A ten-part series on how innovation actually happens inside big companies — why good management rationally kills new ideas (the Innovator's Dilemma), where new bets should live (Three Horizons, the ambidextrous organization), labs that compound, real intrapreneurship (Kickbox, 15% time), innovation accounting, and then the outside game: spin-outs and sister companies, corporate venture capital, backing the right startups in a power-law world, pricing new ventures, and managing runway.",
    cover: "/images/blog/series/innovation-from-within.png",
  },
  "innovation-vto": {
    title: "The Innovation V/TO",
    description:
      "An eight-part series running Traction's full Vision/Traction Organizer as an innovation strategy stack, ordered by V/TO section — core values as the permission structure, core focus as the hedgehog, the ten-year target as a long bet held with institutional patience, marketing strategy as beachheads, the three-year picture as a steerable portfolio, the one-year plan as metered money, rocks as ninety-day experiment contracts, and the issues list as the machine that surfaces bad news. Referenced stories throughout: IBM's EBOs, Tesla's master plan, AWS, ASML's EUV, Apple's 1997 product cull, LEGO's near-death, the Challenger, and the Concorde fallacy.",
    cover: "/images/blog/series/innovation-vto.png",
  },
  "product-stories": {
    title: "Product Stories",
    description:
      "A two-part pair on discovery done right and wrong — Segment and Superhuman's evidence-driven pivots, set against Quibi, Juicero, and Humane's false validation, closing with Klarna and Duolingo's AI-first reversals — told from the record rather than the legend.",
    cover: "/images/blog/series/product-stories.png",
  },
  "leadership-frameworks": {
    title: "The Strategy Cascade",
    description:
      "A seven-part series on the product and engineering leadership frameworks that actually earn their keep — organized by the layer of work each one serves, from strategy formation down to org design, with when-to-use guidance and real failure modes for each, closing with the case for principle-first thinking over framework collecting.",
    cover: "/images/blog/series/leadership-frameworks.png",
  },
  "pm-context-repo": {
    title: "The Product Context Repo",
    description:
      "A six-part build-along: a git-based knowledge repo for product work, the structure that lets both agents and humans navigate it, a signal pipeline that turns support tickets, call transcripts, and CRM notes into structured evidence, MCP connections to your tracker, docs, and chat, commands that draft user stories and PRDs from the repo, and the editorial discipline that keeps AI slop out of your backlog.",
    cover: "/images/blog/series/pm-context-repo.png",
  },
  "continuous-discovery": {
    title: "Continuous Discovery, Hands-On",
    description:
      "A six-module hands-on course on opportunity solution trees and continuous discovery, run against one product end to end — Donut CRM, a relationship-first CRM for founders. Defining an outcome, mining interviews and JTBD for opportunities, recruiting and running discovery sessions (including the no-show playbook), ideating solutions alone and with a group using Liberating Structures, assumption mapping and experiments that test the riskiest thing first, and making discovery a weekly habit that coexists with Shape Up, OKRs, and the rest of your stack. Interactive exercises throughout — you leave with your own tree.",
    cover: "/images/blog/series/continuous-discovery.png",
  },
  "operating-rhythm": {
    title: "The Product Operating Rhythm",
    description:
      "A five-part series on the work between strategy and shipping — a customer-request intake you can defend, the planning stack from undated vision through 5-year, 3-year, yearly, and quarterly plans without repeating yourself, the quarterly planning ritual as a runbook, stakeholder management as a system a product owner runs, and the recovery playbook for when sales sells a feature that was never on the roadmap.",
    cover: "/images/blog/series/operating-rhythm.png",
  },
  "ls-discovery": {
    title: "Liberating Structures: Discovery & Root Cause",
    description:
      "A nineteen-part series applying the Liberating Structures built for surfacing what's actually going on — Troika Consulting, Nine Whys, Wicked Questions, Discovery & Action Dialogue, Appreciative Interviews, Simple Ethnography, Celebrity Interview, and User Experience Fishbowl — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-discovery.png",
  },
  "ls-ideation": {
    title: "Liberating Structures: Ideation & Possibility",
    description:
      "An eleven-part series applying the Liberating Structures built for generating options at scale — 1-2-4-All, TRIZ, Drawing Together, Open Space Technology, and 25/10 Crowd Sourcing — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-ideation.png",
  },
  "ls-decide": {
    title: "Liberating Structures: Prioritization & Decisions",
    description:
      "A fourteen-part series applying the Liberating Structures built for choosing under uncertainty — Ecocycle Planning, Panarchy, Critical Uncertainties, Agreement-Certainty Matrix, and Wise Crowds — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-decide.png",
  },
  "ls-design": {
    title: "Liberating Structures: Design & Prototyping",
    description:
      "A nine-part series applying the Liberating Structures built for shaping a solution fast and cheaply — Min Specs, Improv Prototyping, and Design Storyboards — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-design.png",
  },
  "ls-alignment": {
    title: "Liberating Structures: Alignment & Relating",
    description:
      "A twelve-part series applying the Liberating Structures built for building trust and shared understanding across a group — Impromptu Networking, Conversation Cafe, Heard Seen Respected, Fishbowl, What I Need From You, and Mad Tea — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-alignment.png",
  },
  "ls-retro": {
    title: "Liberating Structures: Retrospectives & Improvement",
    description:
      "A six-part series applying the Liberating Structures built for turning a shipped feature into a documented lesson — What/So What/Now What and 15% Solutions — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-retro.png",
  },
  "ls-culture": {
    title: "Liberating Structures: Culture, Change & Adoption",
    description:
      "A nine-part series applying the Liberating Structures built for spreading a new practice through an organization — Purpose-to-Practice, Shift & Share, Social Network Webbing, and Integrated~Autonomy — to feature-development workshops across a CRM, an AI-native QA tool, an HR leave tool, a Shopify storefront theme, and a Shopify-embedded LMS.",
    cover: "/images/blog/series/ls-culture.png",
  },
};

export const getSeriesMeta = (slug: string | undefined): SeriesMeta | null =>
  slug && slug in seriesRegistry ? seriesRegistry[slug] : null;

/** Series pairs that link to each other ("Continue exploring") on their landing pages. */
export const seriesCompanions: Record<string, string> = {
  "ai-stack": "running-ai-yourself",
  "running-ai-yourself": "ai-stack",
  "homelab-music": "pocket-hi-fi",
  "pocket-hi-fi": "homelab-music",
};

/** Entry post for the audio guides — linked by the AudioStartHere card. */
export const AUDIO_START_HERE_HREF = "/audio/my-music-after-spotify/";
