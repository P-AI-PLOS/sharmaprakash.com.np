#!/usr/bin/env node

/**
 * Renders the "title card + schematic" header used by AI-category posts.
 *
 *   pnpm blog-image:ai src/content/posts/<post>.md
 *
 * Output: public/images/blog/ai/<slug>.png at 1915x821 (21:9). One image per
 * post — `cover` and `thumb` both point at it (see docs/agents/recipes.md).
 *
 * The card copy comes from frontmatter, but the schematic on the right is the
 * bespoke part: each post gets an entry in HEADERS below, following the same
 * per-slug registry pattern as getVisualLines() in render-blog-header.mjs. A
 * registered entry also pins its own line breaks and type sizes, so re-running
 * this script reproduces a published image byte for byte. Posts with no entry
 * fall back to auto-layout, which is a starting point to tune, not a finish.
 */

import { Resvg } from "@resvg/resvg-js";
import matter from "gray-matter";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const WIDTH = 1915;
const HEIGHT = 821;
const MAX_SUBLINE_LINES = 3;

// Card geometry. The headline/subline x values are deliberately staggered
// against the chip — that stagger is the established look, not a rounding slip.
const CARD = { x: 94, y: 112, width: 690, height: 548 };
const CHIP_X = 127;
const HEADLINE_X = 190;
const SUBLINE_X = 221;

const palette = {
  paper: "#F8FAFC",
  surface: "#FFFFFF",
  ink50: "#F1F5F9",
  ink100: "#E2E8F0",
  ink200: "#CBD5E1",
  ink300: "#94A3B8",
  ink400: "#64748B",
  ink500: "#475569",
  ink600: "#334155",
  navy: "#1E293B",
  midnight: "#0F172A",
  amber50: "#FFFBEB",
  amber100: "#FEF3C7",
  amber200: "#FDE68A",
  amber300: "#FCD34D",
  amber400: "#FBBF24",
  amber500: "#F59E0B",
  amber600: "#D97706",
  amber700: "#B45309",
};

/**
 * Per-slug overrides. Every field is optional; anything omitted is derived
 * from frontmatter. `diagram` picks the schematic — add a new builder below
 * rather than overloading an existing one.
 */
const HEADERS = {
  "2026-12-23-how-i-ended-up-with-a-software-factory": {
    chip: "AI · SOFTWARE FACTORY", chipWidth: 310,
    headline: ["Discipline Makes", "the Factory Finish"], headlineSize: 57,
    subline: ["Thirteen rules, ordinary software,", "and a model that is only a setting."],
    sublineSize: 25, pill: "45 seconds → 260+ merged changes", pillWidth: 700,
    diagram: "sindri-journey",
  },
  "2026-09-05-from-prompts-to-harness-engineering": {
    chip: "AI CODING SYSTEMS", chipWidth: 280,
    headline: ["From Prompts", "to Harnesses"], headlineSize: 60,
    subline: ["Shape the request. Supply context.", "Build the loop around the model."],
    sublineSize: 25, pill: "intent → action → evidence", pillWidth: 650,
    diagram: "harness-loop",
  },
  "2026-09-05-beyond-transformers-model-architecture-families": {
    chip: "AI · MODEL ARCHITECTURE", chipWidth: 330,
    headline: ["Beyond", "Transformers"], headlineSize: 62,
    subline: ["Five families. Different ways", "to carry context forward."],
    sublineSize: 25, pill: "attention · recurrence · state", pillWidth: 720,
    diagram: "model-families",
  },
  "2026-09-05-llama-cpp-vllm-lm-studio-local-runtimes": {
    chip: "LOCAL AI TOOLKIT · 1", chipWidth: 300,
    headline: ["Which Tool", "Runs the Model?"], headlineSize: 57,
    subline: ["llama.cpp, vLLM, LM Studio:", "choose by the job."],
    sublineSize: 25, pill: "app → engine → backend", pillWidth: 650,
    diagram: "local-runtime-layers",
  },
  "2026-09-05-cuda-rocm-vulkan-metal-local-ai": {
    chip: "LOCAL AI TOOLKIT · 2", chipWidth: 300,
    headline: ["The Software", "Behind the GPU"], headlineSize: 57,
    subline: ["CUDA, ROCm, Vulkan, Metal:", "the execution path matters."],
    sublineSize: 25, pill: "supported ≠ optimized", pillWidth: 650,
    diagram: "gpu-backend-options",
  },
  "2026-09-05-gguf-quantization-dense-moe-model-files": {
    chip: "LOCAL AI TOOLKIT · 3", chipWidth: 300,
    headline: ["Read the", "Model Labels"], headlineSize: 62,
    subline: ["Format, precision, architecture:", "separate the memory questions."],
    sublineSize: 25, pill: "active work ≠ total storage", pillWidth: 700,
    diagram: "model-artifact-labels",
  },
  "2026-11-23-inkling-2-mini-vs-qwen-on-shuri": {
    chip: "MODEL BENCHMARKS · 1", chipWidth: 320,
    headline: ["The Bigger File", "Answered Faster"], headlineSize: 57,
    subline: ["Inkling 2 Mini and Qwen3.8-27B", "on a Radeon 780M."],
    sublineSize: 25, pill: "Shuri · 64 GB DDR5 · Radeon 780M", pillWidth: 760,
    diagram: "shuri-decode",
  },
  "2026-12-09-qwen4-35b-a3b-on-shuri": {
    chip: "MODEL BENCHMARKS · 2", chipWidth: 320,
    headline: ["A Bigger File,", "Faster Again"], headlineSize: 57,
    subline: ["Qwen4-35B-A3B replaces Inkling", "on the same Radeon 780M."],
    sublineSize: 25, pill: "",
    diagram: "shuri-qwen4-decode",
  },
  "2026-09-05-what-happens-when-you-send-an-ai-prompt": {
    chip: "RUNNING AI · PART 1", chipWidth: 280,
    headline: ["What Happens", "After Send?"], headlineSize: 62,
    subline: ["Prefill reads. Decode writes.", "The cache keeps intermediate state."],
    sublineSize: 25, pill: "prompt → prefill → decode", pillWidth: 650,
    diagram: "inference-flow",
  },
  "2026-09-05-your-model-fits-conversation-memory": {
    chip: "RUNNING AI · PART 2", chipWidth: 280,
    headline: ["The Model Fits.", "Does the", "Conversation?"], headlineSize: 56,
    subline: ["Weights are only one allocation.", "Budget room for every request."],
    sublineSize: 25, pill: "weights + KV + workspace", pillWidth: 650,
    diagram: "memory-budget",
  },
  "2026-09-05-two-gpus-one-narrow-cable": {
    chip: "RUNNING AI · PART 3", chipWidth: 280,
    headline: ["Two GPUs.", "One Narrow", "Cable."], headlineSize: 62,
    subline: ["Trace the transfers before", "counting the extra compute."],
    sublineSize: 25, pill: "host → switch → GPUs", pillWidth: 650,
    diagram: "pcie-topology",
  },
  "2026-09-05-caching-for-coding-agents": {
    chip: "RUNNING AI · PART 4", chipWidth: 280,
    headline: ["Stop Reading", "the Same", "Prompt Twice."], headlineSize: 56,
    subline: ["Stable context can earn a hit.", "Changing requests still do work."],
    sublineSize: 25, pill: "stable prefix · changing request", pillWidth: 750,
    diagram: "prompt-reuse",
  },
  "2026-09-05-prefix-caching-chunked-prefill": {
    chip: "RUNNING AI · PART 5", chipWidth: 280,
    headline: ["Reuse Work.", "Schedule", "What Remains."], headlineSize: 56,
    subline: ["Prefix caching and chunked prefill", "solve different problems."],
    sublineSize: 25, pill: "cache blocks ≠ scheduling slices", pillWidth: 750,
    diagram: "prefill-slices",
  },
  "2026-09-05-one-halo-several-halos-or-gpus": {
    chip: "RUNNING AI · PART 6", chipWidth: 280,
    headline: ["One Halo?", "Several Halos?", "More GPUs?"], headlineSize: 56,
    subline: ["Choose a serving shape", "for the work people actually do."],
    sublineSize: 25, pill: "latency · capacity · concurrency", pillWidth: 750,
    diagram: "serving-shapes",
  },
  "2026-08-15-two-claude-accounts-one-machine": {
    chip: "AI · DEVELOPER SETUP",
    chipWidth: 275,
    headline: ["Two Claude Accounts,", "One Machine"],
    headlineSize: 55,
    subline: [
      "One environment variable. Two subscriptions.",
      "Both stay logged in, side by side.",
    ],
    sublineSize: 25,
    pill: "claude · claudep",
    pillWidth: 500,
    pillTextSize: 23,
    glyph: "link",
    diagram: "parallel-workspaces",
  },
  "2026-09-27-two-codex-accounts-one-session-history": {
    chip: "AI · DEVELOPER SETUP",
    chipWidth: 275,
    headline: ["Two Codex Accounts,", "One Session History"],
    headlineSize: 54,
    subline: [
      "Separate logins. Shared rollouts.",
      "Switch accounts with a session ID.",
    ],
    sublineSize: 25,
    pill: "codex · codexp",
    pillWidth: 500,
    pillTextSize: 23,
    glyph: "link",
    diagram: "codex-session-sharing",
  },
  "2026-08-16-claude-code-many-users-one-debian-box": {
    chip: "AI · SYSADMIN",
    chipWidth: 172,
    headline: ["Running Claude Code", "for a Team on One", "Debian Box"],
    headlineSize: 51,
    headlineX: 219,
    subline: [
      "One Unix user per identity. Managed",
      "settings on top. The kernel draws",
      "the boundary.",
    ],
    sublineSize: 27,
    pill: "apt install claude-code",
    pillWidth: 602,
    pillTextSize: 22,
    glyph: "terminal",
    diagram: "policy-stack",
  },
  "2026-12-03-the-last-classical-hop": {
    chip: "SECURITY · POST-QUANTUM",
    chipWidth: 330,
    headline: ["The Last", "Classical Hop"],
    headlineSize: 58,
    subline: [
      "Your ssh session already speaks ML-KEM.",
      "Your Kamal deploy doesn't, yet.",
    ],
    sublineSize: 25,
    pill: "mlkem768x25519-sha256",
    pillWidth: 470,
    pillTextSize: 22,
    glyph: "terminal",
    diagram: "classical-hop",
  },
  "2026-12-22-nepali-calendar-gem-rewrite-claude-code": {
    chip: "AI · RUBY REWRITE",
    chipWidth: 250,
    headline: ["One Prompt,", "Many Nudges"],
    headlineSize: 60,
    subline: ["A day-by-day walk through the Nepali", "calendar became one table lookup."],
    sublineSize: 25,
    pill: "2,656 µs → 1.7 µs",
    pillWidth: 380,
    pillTextSize: 24,
    diagram: "calendar-lookup",
  },
  "2026-12-25-ai-benchmarks-for-choosing-a-crm-model": {
    chip: "AI · EVALUATION",
    chipWidth: 250,
    headline: ["Pick the Job,", "Then the Model"],
    headlineSize: 57,
    subline: ["The AI benchmarks worth using", "when you choose for a CRM."],
    sublineSize: 25,
    pill: "quality ÷ cost per task",
    pillWidth: 560,
    pillTextSize: 24,
    diagram: "benchmark-shortlist",
  },
  "2026-12-25-small-eval-for-ai-meeting-notes": {
    chip: "AI · EVALUATION",
    chipWidth: 250,
    headline: ["18 Meetings,", "43 Known Answers"],
    headlineSize: 55,
    subline: ["A small eval for AI meeting", "notes, and what it gave us."],
    sublineSize: 25,
    pill: "write, run, compare",
    pillWidth: 420,
    pillTextSize: 24,
    diagram: "eval-steps",
  },
  "2026-12-30-go-for-web-apps": {
    chip: "AI ERA · GO",
    chipWidth: 220,
    headline: ["Go for", "the Web App"],
    headlineSize: 60,
    subline: ["One file, few packages, and code", "an agent can finish."],
    sublineSize: 25,
    pill: "one program + Postgres",
    pillWidth: 480,
    pillTextSize: 24,
    diagram: "one-program",
  },
  "2026-12-30-rust-for-command-line-tools": {
    chip: "AI ERA · RUST",
    chipWidth: 240,
    headline: ["Rust for the", "Command Line"],
    headlineSize: 58,
    subline: ["The compiler reads every change", "your agent makes."],
    sublineSize: 25,
    pill: "agent → compiler → tests",
    pillWidth: 500,
    pillTextSize: 24,
    diagram: "compiler-gate",
  },
};

const diagrams = {
  "eval-steps": evalSteps,
  "one-program": oneProgram,
  "compiler-gate": compilerGate,
  "benchmark-shortlist": benchmarkShortlist,
  "model-families": modelFamilies,
  "local-runtime-layers": localRuntimeLayers,
  "gpu-backend-options": gpuBackendOptions,
  "model-artifact-labels": modelArtifactLabels,
  "shuri-decode": shuriDecode,
  "shuri-qwen4-decode": shuriQwen4Decode,
  "harness-loop": harnessLoop,
  "sindri-journey": sindriJourney,
  "inference-flow": inferenceFlow,
  "memory-budget": memoryBudget,
  "pcie-topology": pcieTopology,
  "prompt-reuse": promptReuse,
  "prefill-slices": prefillSlices,
  "serving-shapes": servingShapes,
  "parallel-workspaces": parallelWorkspaces,
  "codex-session-sharing": codexSessionSharing,
  "policy-stack": policyStack,
  "classical-hop": classicalHop,
  "calendar-lookup": calendarLookup,
  none: () => "",
};

/**
 * Arial/Helvetica advance widths in units per 1000em, ASCII 0x20..0x7E in
 * order. Only used to wrap text and size the chip and pill when a post has no
 * HEADERS entry — registered posts pin their own numbers, so an approximation
 * here can't shift an already-published image. Declared above the render call
 * below: these are consts, so a later declaration would be in the temporal dead
 * zone by the time auto-layout reaches for them.
 */
const ARIAL_REGULAR = buildWidths(
  "278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278",
  "556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556",
  "1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778",
  "667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556",
  "333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556",
  "556 556 333 500 278 556 500 722 500 500 500 334 260 334 584",
);

const ARIAL_BOLD = buildWidths(
  "278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278",
  "556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611",
  "975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778",
  "667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556",
  "333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611",
  "611 611 389 556 333 611 556 778 556 556 500 389 280 389 584",
);

const postPath = process.argv[2];

if (!postPath) {
  fail("Usage: pnpm blog-image:ai src/content/posts/<post>.md");
}

const absolutePostPath = join(repoRoot, postPath);

if (!existsSync(absolutePostPath)) {
  fail(`Post not found: ${postPath}`);
}

const slug = basename(postPath, ".md");
const { data } = matter(readFileSync(absolutePostPath, "utf8"));
const overrides = HEADERS[slug] ?? {};

if (!HEADERS[slug]) {
  console.warn(
    `render-ai-header: no HEADERS entry for "${slug}".\n` +
      `  Card copy is auto-laid-out from frontmatter and the right half will be\n` +
      `  EMPTY — the schematic is per-post and cannot be derived. Add an entry to\n` +
      `  HEADERS with a diagram, then re-run to pin the result.`,
  );
}

const publicSlug = stripDatePrefix(slug);
const spec = buildSpec({ data, overrides, publicSlug });
const outputPath = join(repoRoot, "public", "images", "blog", "ai", `${publicSlug}.png`);

mkdirSync(dirname(outputPath), { recursive: true });

const png = new Resvg(render(spec), {
  fitTo: { mode: "width", value: WIDTH },
  font: {
    fontFiles: [
      "/System/Library/Fonts/Supplemental/Arial.ttf",
      "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
      "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
      "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ].filter((path) => existsSync(path)),
    loadSystemFonts: true,
    defaultFontFamily: "Arial",
  },
})
  .render()
  .asPng();

writeFileSync(outputPath, png);
console.log(`Wrote ${outputPath} (${WIDTH}x${HEIGHT})`);
console.log(`  cover/thumb: /images/blog/ai/${publicSlug}.png`);

// ---------------------------------------------------------------- spec

function buildSpec({ data, overrides, publicSlug }) {
  const chip = overrides.chip ?? autoChip(data);
  const headlineSize = overrides.headlineSize ?? 55;
  const headlineX = overrides.headlineX ?? HEADLINE_X;
  const headline =
    overrides.headline ??
    wrap(autoHeadline(String(data.title ?? publicSlug)), {
      maxWidth: CARD.x + CARD.width - 40 - headlineX,
      fontSize: headlineSize,
      weight: 700,
      letterSpacing: -1.1,
    });
  const sublineSize = overrides.sublineSize ?? 25;
  const subline =
    overrides.subline ??
    autoSubline(String(data.excerpt ?? ""), {
      maxWidth: CARD.x + CARD.width - 40 - SUBLINE_X,
      fontSize: sublineSize,
    });
  const pill = overrides.pill ?? "";
  const pillTextSize = overrides.pillTextSize ?? 22;

  return {
    chip,
    chipWidth:
      overrides.chipWidth ??
      Math.round(measure(chip, 16, 700, 2.5)) + 52,
    headline,
    headlineSize,
    headlineX,
    subline,
    sublineSize,
    pill,
    pillTextSize,
    pillWidth:
      overrides.pillWidth ??
      Math.round(measure(pill, pillTextSize, 700, 0.3)) + 116,
    glyph: overrides.glyph ?? "terminal",
    diagram: diagrams[overrides.diagram ?? "none"] ?? diagrams.none,
  };
}

function autoChip(data) {
  const directory = String(data.directory ?? "ai");
  const tag = Array.isArray(data.tags) ? data.tags[0] : data.tags;
  const parts = [directory, tag].filter(Boolean).map((part) => String(part).replace(/-/g, " "));

  return parts.join(" · ").toUpperCase();
}

/**
 * Titles here are usually "Headline: subtitle" — the headline is the half worth
 * setting large. Which half that is isn't reliably derivable (compare
 * "Two Claude Accounts, One Machine: Hot-Swapping…" against
 * "Past Ten: Running Claude Code…"), so this takes the part before the colon
 * and leaves the judgement call to a HEADERS entry.
 */
function autoHeadline(title) {
  const cleaned = title.replace(/`/g, "").replace(/\s+/g, " ").trim();
  const [before] = cleaned.split(/:\s/);

  return before || cleaned;
}

/**
 * Excerpts run long, and the card holds three lines. Add whole sentences while
 * they fit, then stop — a subline that ends mid-clause ("…rate-limit pacing a")
 * reads as a rendering fault. If even one sentence overruns, trim it on a word
 * boundary and mark the cut.
 */
function autoSubline(excerpt, { maxWidth, fontSize }) {
  const measured = (text) =>
    wrap(text, { maxWidth, fontSize, weight: 400, letterSpacing: 0.05 });
  const cleaned = excerpt.replace(/`/g, "").replace(/\s+/g, " ").trim();

  if (!cleaned) return [""];

  const sentences = cleaned.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [cleaned];
  let kept = "";

  for (const sentence of sentences) {
    const candidate = (kept + sentence).trim();

    if (measured(candidate).length > MAX_SUBLINE_LINES) break;
    kept = candidate;
  }

  if (kept) return measured(kept);

  // A single sentence longer than the card: cut it on a word boundary.
  const words = cleaned.split(" ");
  let truncated = "";

  for (const word of words) {
    const candidate = truncated ? `${truncated} ${word}` : word;

    if (measured(`${candidate}…`).length > MAX_SUBLINE_LINES) break;
    truncated = candidate;
  }

  return measured(`${truncated}…`);
}

// ------------------------------------------------------------- rendering

function render(spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="${palette.ink200}" stroke-width="1" opacity="0.32"/>
    </pattern>
    <radialGradient id="wash" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1175 330) rotate(90) scale(510 770)">
      <stop offset="0" stop-color="${palette.amber200}" stop-opacity="0.60"/>
      <stop offset="0.50" stop-color="${palette.amber100}" stop-opacity="0.36"/>
      <stop offset="1" stop-color="${palette.amber50}" stop-opacity="0"/>
    </radialGradient>
    <filter id="card-shadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="${palette.navy}" flood-opacity="0.08"/>
    </filter>
    <filter id="mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="14" stdDeviation="17" flood-color="${palette.navy}" flood-opacity="0.11"/>
    </filter>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="${palette.paper}"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#wash)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
  <path d="M0 700 C300 625 530 710 790 655 C1080 570 1430 530 1915 610 L1915 821 L0 821 Z" fill="${palette.ink200}" opacity="0.48"/>

  <rect x="${CARD.x}" y="${CARD.y}" width="${CARD.width}" height="${CARD.height}" rx="30" fill="${palette.surface}" fill-opacity="0.93" stroke="${palette.ink100}" stroke-width="2" filter="url(#card-shadow)"/>
  ${chipMark(spec)}
  ${headlineMark(spec)}
  ${sublineMark(spec)}

  ${spec.diagram()}
  ${bottomPill(spec)}
</svg>`;
}

function chipMark({ chip, chipWidth }) {
  return `
  <rect x="${CHIP_X}" y="150" width="${chipWidth}" height="37" rx="19" fill="${palette.amber100}" stroke="${palette.amber300}" stroke-width="1"/>
  <text x="${CHIP_X + 26}" y="175" fill="${palette.amber700}" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="2.5">${escapeXml(chip)}</text>`;
}

function headlineMark({ headline, headlineSize, headlineX }) {
  const startY = headline.length >= 3 ? 243 : 286;
  const lineHeight = Math.round(headlineSize * 1.12);

  return `<text x="${headlineX}" y="${startY}" fill="${palette.midnight}" font-family="Arial, Helvetica, sans-serif" font-size="${headlineSize}" font-weight="700" letter-spacing="-1.1">${headline
    .map((line, index) => `<tspan x="${headlineX}" dy="${index === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`)
    .join("")}</text>`;
}

function sublineMark({ subline, sublineSize }) {
  const startY = subline.length >= 3 ? 508 : 520;

  return `<text x="${SUBLINE_X}" y="${startY}" fill="${palette.ink500}" font-family="Arial, Helvetica, sans-serif" font-size="${sublineSize}" font-weight="400" letter-spacing="0.05">${subline
    .map((line, index) => `<tspan x="${SUBLINE_X}" dy="${index === 0 ? 0 : 34}">${escapeXml(line)}</tspan>`)
    .join("")}</text>`;
}

/** Two mirrored workspaces, dashed symlinks down to one shared tool layer. */
function diagramBox(x, y, width, label, accent = false) {
  return `<rect x="${x}" y="${y}" width="${width}" height="80" rx="16" fill="${accent ? palette.amber100 : palette.surface}" stroke="${accent ? palette.amber500 : palette.ink200}" stroke-width="2"/>
    <text x="${x + width / 2}" y="${y + 49}" text-anchor="middle" font-family="Arial" font-size="24" font-weight="700" fill="${palette.navy}">${escapeXml(label)}</text>`;
}

function diagramLine(x1, y1, x2, y2) {
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${palette.ink400}" stroke-width="4" fill="none"/>`;
}

function harnessLoop() {
  return diagramLine(1320, 210, 1320, 530)
    + diagramBox(1030, 120, 600, "task · context · boundaries")
    + diagramBox(1030, 285, 600, "harness ↔ model", true)
    + diagramBox(1030, 450, 600, "tools ↔ observed results");
}

function sindriJourney() {
  return diagramLine(1320, 210, 1320, 530)
    + diagramBox(1030, 120, 600, "agents · decide what to do")
    + diagramBox(1030, 285, 600, "factory · same steps, every time")
    + diagramBox(1030, 450, 600, "model · one line in a setting", true);
}

function inferenceFlow() {
  return diagramLine(1320, 220, 1320, 500)
    + diagramBox(1070, 160, 500, "repository prompt")
    + diagramBox(1070, 310, 500, "prefill → KV state", true)
    + diagramBox(1070, 460, 500, "decode → answer");
}

function modelFamilies() {
  return ["attention · Gemma", "recurrence · RWKV", "convolution · WaveNet", "state space · Mamba", "hybrid · Qwen3.8"]
    .map((label, i) => diagramBox(1030, 110 + i * 104, 610, label, i === 4)).join("");
}

function localRuntimeLayers() {
  return diagramLine(1320, 200, 1320, 540)
    + diagramBox(1020, 120, 600, "client · chat or coding agent")
    + diagramBox(1020, 285, 600, "engine · execute and schedule", true)
    + diagramBox(1020, 450, 600, "backend · reach the processor");
}

function gpuBackendOptions() {
  return diagramBox(1120, 125, 420, "model operations", true)
    + diagramLine(1330, 205, 1330, 260)
    + diagramLine(1110, 260, 1550, 260)
    + diagramLine(1110, 260, 1110, 295)
    + diagramLine(1550, 260, 1550, 295)
    + diagramBox(970, 295, 330, "CUDA · NVIDIA")
    + diagramBox(1370, 295, 330, "ROCm · AMD")
    + diagramBox(970, 435, 330, "Vulkan · portable")
    + diagramBox(1370, 435, 330, "Metal · Apple");
}

function modelArtifactLabels() {
  return ["identity · model + revision", "container · GGUF / safetensors", "precision · BF16 / quantized", "routing · dense / MoE"]
    .map((label, i) => diagramBox(990, 135 + i * 120, 700, label, i === 3)).join("");
}

function shuriDecode() {
  return decodeBars([
    { label: "Inkling · llama.cpp", rate: 13.48, color: palette.amber500 },
    { label: "Inkling · Strata", rate: 8.9, color: palette.ink400 },
    { label: "Qwen3.8-27B · llama.cpp", rate: 4.14, color: palette.ink400 },
  ], 15);
}

function shuriQwen4Decode() {
  return decodeBars([
    { label: "Qwen4-35B-A3B · tuned, MTP", rate: 27.64, color: palette.amber500 },
    { label: "Qwen4-35B-A3B · llama-bench", rate: 18.95, color: palette.amber300 },
    { label: "Inkling 2 Mini · llama-bench", rate: 13.48, color: palette.ink400 },
    { label: "Qwen3.8-27B · llama-bench", rate: 4.14, color: palette.ink400 },
  ], 30, { title: "Writing speed on Shuri · tok/s", rowGap: 112, top: 292, cardHeight: 590 });
}

function decodeBars(results, scale, { title = "Short-context generation · tok/s", rowGap = 115, top = 263, cardHeight = 475 } = {}) {
  const rows = results.map(({ label, rate, color }, index) => {
    const y = top + index * rowGap;
    const width = rate / scale * 585;
    return `<text x="986" y="${y}" font-family="Arial" font-size="29" font-weight="700" fill="${palette.navy}">${escapeXml(label)}</text>
      <rect x="986" y="${y + 20}" width="585" height="27" rx="13" fill="${palette.ink100}"/>
      <rect x="986" y="${y + 20}" width="${width}" height="27" rx="13" fill="${color}"/>
      <text x="1660" y="${y + 45}" text-anchor="end" font-family="Arial" font-size="32" font-weight="700" fill="${palette.navy}">${rate.toFixed(2)}</text>`;
  }).join("");
  return `<rect x="928" y="137" width="795" height="${cardHeight}" rx="30" fill="${palette.surface}" stroke="${palette.ink200}" stroke-width="2" filter="url(#mini-shadow)"/>
    <text x="986" y="205" font-family="Arial" font-size="31" font-weight="700" fill="${palette.navy}">${escapeXml(title)}</text>
    ${rows}`;
}

function memoryBudget() {
  return ["weights", "active KV state", "runtime workspace", "safety headroom"]
    .map((label, i) => diagramBox(1040, 135 + i * 110, 560, label, i === 1)).join("");
}

function pcieTopology() {
  return diagramLine(1320, 210, 1320, 500)
    + diagramLine(1150, 490, 1490, 490)
    + diagramLine(1150, 490, 1150, 520)
    + diagramLine(1490, 490, 1490, 520)
    + diagramBox(1120, 140, 400, "CPU / shared memory")
    + diagramBox(1120, 320, 400, "PCIe switch", true)
    + diagramBox(1020, 520, 260, "GPU A")
    + diagramBox(1360, 520, 260, "GPU B");
}

function promptReuse() {
  return ["question A", "question B", "question C"].map((label, i) =>
    diagramBox(980, 165 + i * 145, 370, "same prefix", true)
    + diagramLine(1350, 205 + i * 145, 1390, 205 + i * 145)
    + diagramBox(1390, 165 + i * 145, 260, label)).join("");
}

function prefillSlices() {
  return diagramBox(1000, 145, 640, "cached beginning: reuse", true)
    + diagramBox(1000, 295, 300, "prefill slice")
    + diagramBox(1340, 295, 300, "decode turn", true)
    + diagramBox(1000, 445, 300, "prefill slice")
    + diagramBox(1340, 445, 300, "decode turn", true)
    + diagramLine(1300, 335, 1340, 335)
    + diagramLine(1300, 485, 1340, 485);
}

function servingShapes() {
  return diagramLine(1320, 220, 1320, 470)
    + diagramLine(1050, 370, 1590, 370)
    + diagramLine(1050, 370, 1050, 470)
    + diagramLine(1590, 370, 1590, 470)
    + diagramBox(1120, 160, 400, "requests → router", true)
    + ["worker A", "worker B", "worker C"].map((label, i) =>
      diagramBox(940 + i * 270, 470, 220, label)).join("");
}

function parallelWorkspaces() {
  return `
  <g>
    <path d="M1187 397 C1187 350 1177 325 1177 282" fill="none" stroke="${palette.ink300}" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 10"/>
    <path d="M1475 397 C1475 350 1487 325 1487 282" fill="none" stroke="${palette.ink300}" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 10"/>

    ${workspaceCard(1042, 166, "~/.claude")}
    ${workspaceCard(1352, 166, "~/.claude-p")}

    <rect x="1050" y="397" width="570" height="132" rx="24" fill="${palette.navy}" stroke="${palette.ink500}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="1080" y="424" width="110" height="8" rx="4" fill="${palette.amber500}"/>
    <rect x="1080" y="451" width="220" height="8" rx="4" fill="${palette.ink300}"/>
    <rect x="1080" y="475" width="165" height="8" rx="4" fill="${palette.ink400}"/>
    <text x="1080" y="512" fill="${palette.ink50}" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="0.5">agents · skills · hooks</text>
    <circle cx="1187" cy="397" r="9" fill="${palette.surface}" stroke="${palette.ink300}" stroke-width="3"/>
    <circle cx="1475" cy="397" r="9" fill="${palette.surface}" stroke="${palette.ink300}" stroke-width="3"/>
  </g>`;
}

function codexSessionSharing() {
  return `
  <g>
    <path d="M1172 295 V402 M1478 295 V402" fill="none" stroke="${palette.ink300}" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 10"/>
    ${workspaceCard(1042, 175, "~/.codex")}
    ${workspaceCard(1352, 175, "~/.codex-p")}
    <rect x="1047" y="402" width="572" height="135" rx="24" fill="${palette.navy}" stroke="${palette.ink500}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="1080" y="429" width="96" height="8" rx="4" fill="${palette.amber500}"/>
    <rect x="1080" y="455" width="203" height="8" rx="4" fill="${palette.ink300}"/>
    <text x="1080" y="515" fill="${palette.ink50}" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700">shared sessions / images</text>
    <circle cx="1172" cy="402" r="9" fill="${palette.surface}" stroke="${palette.ink300}" stroke-width="3"/>
    <circle cx="1478" cy="402" r="9" fill="${palette.surface}" stroke="${palette.ink300}" stroke-width="3"/>
  </g>`;
}

function workspaceCard(x, y, label) {
  return `
    <rect x="${x}" y="${y}" width="260" height="116" rx="20" fill="${palette.surface}" fill-opacity="0.94" stroke="${palette.ink200}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="${x + 28}" y="${y + 29}" width="82" height="8" rx="4" fill="${palette.amber600}"/>
    <rect x="${x + 28}" y="${y + 52}" width="126" height="7" rx="3.5" fill="${palette.ink300}"/>
    <rect x="${x + 28}" y="${y + 73}" width="94" height="7" rx="3.5" fill="${palette.ink200}"/>
    <text x="${x + 28}" y="${y + 104}" fill="${palette.ink600}" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="0.25">${escapeXml(label)}</text>
    <circle cx="${x + 230}" cy="${y + 27}" r="10" fill="${palette.amber500}" stroke="${palette.amber600}" stroke-width="3"/>
  `;
}

/** Policy on top, shared tooling under it, isolated users at the bottom. */
function policyStack() {
  const users = ["alice", "bob", "carol", "dave"];
  const xs = [1028, 1180, 1332, 1484];

  return `
  <g>
    <rect x="1028" y="142" width="586" height="92" rx="20" fill="${palette.amber100}" fill-opacity="0.96" stroke="${palette.amber500}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="1028" y="142" width="586" height="14" rx="7" fill="${palette.amber500}"/>
    <circle cx="1070" cy="188" r="11" fill="${palette.amber500}" stroke="${palette.amber600}" stroke-width="3"/>
    <text x="1095" y="197" fill="${palette.amber700}" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="0.4">/etc/claude-code</text>

    ${xs.map((x) => `<path d="M${x + 65} 234 V303 M${x + 65} 401 V483" fill="none" stroke="${palette.ink300}" stroke-width="3" stroke-linecap="round"/>`).join("\n    ")}

    <rect x="1028" y="303" width="586" height="98" rx="20" fill="${palette.navy}" stroke="${palette.ink500}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="1060" y="331" width="110" height="8" rx="4" fill="${palette.amber500}"/>
    <rect x="1060" y="353" width="188" height="7" rx="3.5" fill="${palette.ink300}"/>
    <text x="1060" y="387" fill="${palette.ink50}" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" letter-spacing="0.4">/opt/claude/shared</text>

    ${users.map((user, i) => userCard(xs[i], 483, user)).join("\n")}
  </g>`;
}

/** Two clients, one server: ssh negotiates ML-KEM, Kamal's net-ssh stays classical. */
function classicalHop() {
  const label = (x, y, text, fill, size = 18) =>
    `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="700" letter-spacing="0.3">${escapeXml(text)}</text>`;

  return `
  <g>
    <path d="M1250 222 C1340 222 1360 330 1430 330" fill="none" stroke="${palette.amber500}" stroke-width="6" stroke-linecap="round"/>
    <path d="M1250 498 C1340 498 1360 390 1430 390" fill="none" stroke="${palette.ink300}" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 10"/>

    ${workspaceCard(990, 164, "ssh · OpenSSH 10")}
    ${workspaceCard(990, 440, "kamal · net-ssh")}

    <rect x="1430" y="270" width="190" height="180" rx="24" fill="${palette.navy}" stroke="${palette.ink500}" stroke-width="2" filter="url(#mini-shadow)"/>
    <rect x="1460" y="300" width="96" height="8" rx="4" fill="${palette.amber500}"/>
    <rect x="1460" y="324" width="130" height="7" rx="3.5" fill="${palette.ink300}"/>
    <rect x="1460" y="346" width="80" height="7" rx="3.5" fill="${palette.ink400}"/>
    ${label(1460, 420, "server", palette.ink50, 22)}

    <rect x="1262" y="168" width="150" height="34" rx="17" fill="${palette.amber100}" stroke="${palette.amber500}" stroke-width="2"/>
    ${label(1281, 191, "ML-KEM", palette.amber700)}
    <rect x="1262" y="518" width="150" height="34" rx="17" fill="${palette.surface}" stroke="${palette.ink300}" stroke-width="2"/>
    ${label(1278, 541, "x25519", palette.ink500)}
  </g>`;
}

/**
 * Asar 2082 BS, a real 32-day month that starts on a Sunday. The dashed trail
 * steps through every day to reach the 29th; the amber arrow goes straight there.
 */
function calendarLookup() {
  const card = { x: 928, y: 100, width: 795, height: 520 };
  const cell = { width: 101, height: 80 };
  const grid = { x: 972, y: 194 };
  const days = 32;
  const target = 29;
  const centre = (day) => ({
    x: grid.x + ((day - 1) % 7) * cell.width + cell.width / 2,
    y: grid.y + Math.floor((day - 1) / 7) * cell.height + 52,
  });

  const cells = Array.from({ length: days }, (_, index) => {
    const day = index + 1;
    const { x, y } = centre(day);
    const isTarget = day === target;
    const isSaturday = day % 7 === 0;
    const fill = isTarget ? palette.amber500 : isSaturday ? palette.amber100 : palette.paper;
    const text = isTarget ? palette.midnight : isSaturday ? palette.amber700 : palette.ink500;

    return `<rect x="${x - 46}" y="${y - 48}" width="92" height="70" rx="12" fill="${fill}" stroke="${isTarget ? palette.amber600 : palette.ink100}" stroke-width="2"/>
    <text x="${x}" y="${isTarget ? y - 3 : y - 19}" text-anchor="middle" fill="${text}" font-family="Arial, Helvetica, sans-serif" font-size="${isTarget ? 32 : 20}" font-weight="700">${day}</text>`;
  }).join("\n    ");

  const rows = [1, 8, 15, 22].map((first) => {
    const start = centre(first);
    const end = centre(first + 6);
    const gutter = start.y + 26;
    const drop = first === 22
      ? `H${start.x} V${centre(target).y - 48}`
      : `H${start.x - 32} V${start.y + cell.height} H${start.x}`;

    return `M${start.x} ${start.y} H${end.x} V${gutter} ${drop}`;
  }).join(" ");

  const steps = Array.from({ length: target - 1 }, (_, index) => {
    const { x, y } = centre(index + 1);

    return `<circle cx="${x}" cy="${y}" r="6" fill="${palette.surface}" stroke="${palette.ink400}" stroke-width="3"/>`;
  }).join("");

  const arrowY = centre(target).y - 13;
  const arrowEnd = centre(target).x - 50;

  return `
  <g>
    <rect x="${card.x}" y="${card.y}" width="${card.width}" height="${card.height}" rx="30" fill="${palette.surface}" stroke="${palette.ink200}" stroke-width="2" filter="url(#mini-shadow)"/>
    <text x="976" y="160" fill="${palette.navy}" font-family="Arial, Helvetica, sans-serif" font-size="31" font-weight="700">Asar 2082 BS</text>
    ${cells}
    <path d="${rows}" fill="none" stroke="${palette.ink300}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 8"/>
    ${steps}
    <path d="M812 ${arrowY} H${arrowEnd - 14}" fill="none" stroke="${palette.amber500}" stroke-width="8" stroke-linecap="round"/>
    <path d="M${arrowEnd - 24} ${arrowY - 16} L${arrowEnd - 4} ${arrowY} L${arrowEnd - 24} ${arrowY + 16}" fill="none" stroke="${palette.amber500}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="812" cy="${arrowY}" r="11" fill="${palette.surface}" stroke="${palette.amber500}" stroke-width="6"/>
  </g>`;
}

function oneProgram() {
  const parts = ["Pages", "Server", "Jobs", "Migrations"];
  return `
  <g>${parts
    .map((label, index) => {
      const x = 935 + (index % 2) * 400;
      const y = 120 + Math.floor(index / 2) * 125;
      const bottom = index > 1 ? diagramLine(x + 190, y + 95, 1325, 438) : "";
      return `${bottom}${diagramBox(x, y, 380, label)}`;
    })
    .join("")}${diagramBox(1005, 445, 640, "One Go program", true)}
  </g>`;
}

function compilerGate() {
  const centre = 1325;
  const steps = [
    { label: "The agent writes", width: 640 },
    { label: "The compiler refuses", width: 640, accent: true },
    { label: "The tests judge", width: 640 },
  ];
  return `
  <g>${steps
    .map(({ label, width, accent }, index) => {
      const y = 170 + index * 155;
      const arrow = index ? diagramLine(centre, y - 60, centre, y - 6) : "";
      return `${arrow}${diagramBox(centre - width / 2, y, width, label, accent)}`;
    })
    .join("")}
  </g>`;
}

function evalSteps() {
  const centre = 1325;
  const steps = [
    { label: "Write a meeting", width: 640 },
    { label: "Write the answers first", width: 640 },
    { label: "Let code compare", width: 640, accent: true },
  ];

  return `
  <g>${steps
    .map(({ label, width, accent }, index) => {
      const y = 170 + index * 155;
      const arrow = index ? diagramLine(centre, y - 60, centre, y - 6) : "";

      return `${arrow}${diagramBox(centre - width / 2, y, width, label, accent)}`;
    })
    .join("")}
  </g>`;
}

function benchmarkShortlist() {
  const stages = [
    { label: "One CRM job", width: 720 },
    { label: "Its benchmark", width: 570 },
    { label: "Two or three models", width: 480 },
    { label: "Your meetings", width: 380, accent: true },
  ];
  const centre = 1325;

  return `
  <g>${stages
    .map(({ label, width, accent }, index) => {
      const y = 130 + index * 135;
      const arrow = index ? diagramLine(centre, y - 40, centre, y - 6) : "";

      return `${arrow}${diagramBox(centre - width / 2, y, width, label, accent)}`;
    })
    .join("")}
  </g>`;
}

function userCard(x, y, label) {
  return `
    <rect x="${x}" y="${y}" width="130" height="112" rx="18" fill="${palette.surface}" fill-opacity="0.95" stroke="${palette.ink200}" stroke-width="2" filter="url(#mini-shadow)"/>
    <path d="M${x + 55} ${y + 42} V${y + 34} C${x + 55} ${y + 20}, ${x + 75} ${y + 20}, ${x + 75} ${y + 34} V${y + 42}" fill="none" stroke="${palette.ink400}" stroke-width="4" stroke-linecap="round"/>
    <rect x="${x + 50}" y="${y + 40}" width="30" height="25" rx="5" fill="none" stroke="${palette.ink400}" stroke-width="4"/>
    <circle cx="${x + 65}" cy="${y + 52}" r="3" fill="${palette.ink400}"/>
    <text x="${x + 65}" y="${y + 91}" text-anchor="middle" fill="${palette.ink600}" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="0.3">${label}</text>
  `;
}

function bottomPill({ pill, pillWidth, pillTextSize, glyph }) {
  if (!pill) return "";

  const glyphs = {
    link: `<circle cx="1056" cy="691" r="18" fill="${palette.amber500}"/><circle cx="1050" cy="687" r="4" fill="${palette.navy}"/><circle cx="1062" cy="695" r="4" fill="${palette.navy}"/><path d="M1053 690 L1059 693" stroke="${palette.navy}" stroke-width="3" stroke-linecap="round"/>`,
    terminal: `<circle cx="1056" cy="691" r="18" fill="${palette.amber500}"/><path d="M1049 684 L1056 691 L1049 698 M1059 699 H1066" fill="none" stroke="${palette.navy}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  };

  return `
  <rect x="1012" y="655" width="${pillWidth}" height="72" rx="36" fill="${palette.navy}"/>
  ${glyphs[glyph] ?? glyphs.terminal}
  <text x="1094" y="700" fill="${palette.ink50}" font-family="Arial, Helvetica, sans-serif" font-size="${pillTextSize}" font-weight="700" letter-spacing="0.3">${escapeXml(pill)}</text>`;
}

// --------------------------------------------------------------- helpers

function buildWidths(...rows) {
  const values = rows.join(" ").split(/\s+/).map(Number);
  const table = {};

  // ASCII 0x20..0x7E in order.
  values.forEach((value, index) => {
    table[String.fromCharCode(0x20 + index)] = value;
  });
  table["·"] = 278;
  table["—"] = 1000;
  table["’"] = table["'"];

  return table;
}

function measure(text, fontSize, weight, letterSpacing = 0) {
  const table = weight >= 700 ? ARIAL_BOLD : ARIAL_REGULAR;
  const chars = [...String(text)];
  const units = chars.reduce((sum, char) => sum + (table[char] ?? 556), 0);

  return (units / 1000) * fontSize + letterSpacing * Math.max(0, chars.length - 1);
}

function wrap(text, { maxWidth, fontSize, weight, letterSpacing }) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;

    if (current && measure(candidate, fontSize, weight, letterSpacing) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);

  return lines.length ? lines : [""];
}

function stripDatePrefix(slug) {
  return slug.replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

function escapeXml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function fail(message) {
  console.error(`render-ai-header: ${message}`);
  process.exit(1);
}
