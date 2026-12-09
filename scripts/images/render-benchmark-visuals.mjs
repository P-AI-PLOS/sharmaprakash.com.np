#!/usr/bin/env node
// Renders the static charts and diagrams for Local Model Benchmarks posts
// (series `local-model-benchmarks`). Sibling of render-model-index-chart.mjs,
// which keeps the Artificial Analysis charts and the speed-progression bars.
//
//   node scripts/images/render-benchmark-visuals.mjs
//
// Every entry in VISUALS is dated and copies its numbers from the post it
// illustrates. Never edit a published entry: add a new dated one. Each
// renderer puts every value into the SVG <title>, so the image is readable
// without seeing it; the Markdown alt text must carry the same values.
//
// Kinds:
//   bars    grouped horizontal bars on one shared scale
//   panels  small multiples: one column per metric, each with its own scale
//   pairs   matched two-way comparison, each row scaled to its own maximum
//   lines   a value against context depth, one line per series
//   budget  stacked memory bars against a cap
//   files   where a model's files live (GPU-mapped memory or system RAM)
//
// Colour: amber marks what runs on the homelab now; navy and slate are the
// comparisons. Every series also has a text label, so colour is never the
// only cue.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

// Same values as palette in render-ai-header.mjs.
export const palette = {
  surface: "#FFFFFF",
  ink50: "#F1F5F9",
  ink100: "#E2E8F0",
  ink200: "#CBD5E1",
  ink400: "#64748B",
  ink500: "#475569",
  ink600: "#334155",
  navy: "#1E293B",
  amber50: "#FFFBEB",
  amber100: "#FEF3C7",
  amber500: "#F59E0B",
  amber600: "#D97706",
  amber700: "#B45309",
};

const SERIES_FILL = { now: palette.amber500, a: palette.navy, b: palette.ink400 };
// Lines are thin, so they use the darker amber to keep 3:1 against white.
const LINE_FILL = { ...SERIES_FILL, now: palette.amber600 };
const FONT = "Inter, Arial, Helvetica, sans-serif";
const W = 1200;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Rough advance width for Inter/Arial, used only to place notes after values.
const textWidth = (s, size) => String(s).length * size * 0.56;
const fmt = (v, d) => (d == null ? String(v) : v.toFixed(d));

export const VISUALS = {
  "qwen4-shuri-files-2026-12-09": {
    kind: "files",
    title: "Qwen4-35B-A3B on Shuri: two files, two places",
    source: "Unsloth UD-Q4_K_XL GGUF. llama-bench reports the pair as 33.74 GiB; Inkling 2 Mini's single file was 16.41 GiB.",
    out: "public/images/blog/ai/qwen4-shuri-files-2026-12-09.svg",
    files: [
      { name: "Weights file", size: "24.7 GB", detail: "35B parameters, 3B active per token", inner: "MTP layer (2B) lives inside", to: 0 },
      { name: "N-gram table (engram)", size: "11.5 GB", detail: "10 million bigrams and trigrams", inner: "looked up at the second layer", to: 1 },
    ],
    places: [
      { name: "Radeon 780M", detail: "through GTT, system memory the GPU maps", now: true },
      { name: "System RAM, for the CPU", detail: "-ot per_layer_token_embd=CPU" },
    ],
    footer: "Both places are Shuri's 64 GB of DDR5: the 780M has no memory of its own.",
  },
  "qwen4-three-models-2026-12-09": {
    kind: "panels",
    title: "Same llama-bench command, three models on the Radeon 780M (tok/s)",
    source: "llama.cpp Vulkan, full offload, Flash Attention, 8 threads, mean of 3 runs. Qwen4: b12973, 9 Dec 2026; others: b12651, Nov 2026.",
    out: "public/images/blog/ai/qwen4-three-models-2026-12-09.svg",
    labels: [
      { label: "Qwen4-35B-A3B", now: true },
      { label: "Inkling 2 Mini" },
      { label: "Qwen3.8-27B" },
    ],
    panels: [
      { title: "Read 512 tokens", max: 400, decimals: 2, values: [343.08, 160.49, 94.86] },
      { title: "Write 128 tokens", max: 22, decimals: 2, values: [18.95, 13.48, 4.14] },
      { title: "Write after 4,096", max: 22, decimals: 2, values: [18.18, 11.35, null] },
    ],
    missing: "not run",
  },
  "qwen4-context-depth-2026-12-09": {
    kind: "lines",
    title: "Qwen4-35B-A3B writing speed as the context fills (tok/s)",
    source: "llama-bench on Shuri, 128 tokens written after each prefix. f16: install day. Q8_0: the cache format the service uses.",
    out: "public/images/blog/ai/qwen4-context-depth-2026-12-09.svg",
    xMax: 32768,
    yMax: 24,
    xTicks: [[0, "0"], [8192, "8K"], [16384, "16K"], [24576, "24K"], [32768, "32K"]],
    xLabel: "tokens already in context",
    series: [
      { label: "f16 cache (llama-bench default)", fill: "a", points: [[0, 20.3], [16384, 19.4]], decimals: 1 },
      { label: "Q8_0 cache (the service)", fill: "now", points: [[0, 19.13], [16384, 16.12], [32768, 16.98]], decimals: 2 },
    ],
    marker: { x: 32000, label: "Q8_0 sparse attention likely starts near 32,000" },
  },
  "qwen4-mtp-update-2026-12-09": {
    kind: "bars",
    title: "The MTP update: writing 512 tokens, one request (tok/s)",
    source: "Greedy, temperature 0, three prompts, two runs each. Notes show the share of guesses accepted.",
    out: "public/images/blog/ai/qwen4-mtp-update-2026-12-09.svg",
    max: 30,
    decimals: 2,
    groups: [
      {
        label: "Before the update (old MTP layer)",
        rows: [
          { label: "MTP off", value: 18.48, fill: "b" },
          { label: "2-token guesses", value: 23.81, fill: "b", note: "61% accepted" },
          { label: "3-token guesses", value: 21.17, fill: "b", note: "45% accepted" },
        ],
      },
      {
        label: "After the update (new MTP layer)",
        rows: [
          { label: "MTP off", value: 18.41, fill: "a" },
          { label: "2-token guesses", value: 25.3, fill: "now", note: "66% accepted · +37%", strong: true },
          { label: "3-token guesses", value: 25.03, fill: "a", note: "58% accepted" },
        ],
      },
    ],
  },
  "qwen4-mtp-gpu-busy-2026-12-09": {
    kind: "bars",
    title: "MTP with one request and with two (tok/s)",
    source: "One-prompt diagnostic run (the story prompt, 512 tokens), llama.cpp b13098, 2-token guesses. Two at once: both streams added.",
    out: "public/images/blog/ai/qwen4-mtp-gpu-busy-2026-12-09.svg",
    max: 32,
    decimals: 2,
    asideTitle: "GPU busy",
    groups: [
      {
        label: "One request",
        rows: [
          { label: "MTP off", value: 19.05, fill: "b", aside: "95.8%" },
          { label: "MTP on", value: 23.14, fill: "now", note: "+21%", aside: "93.5%", strong: true },
        ],
      },
      {
        label: "Two requests at once, both streams together",
        rows: [
          { label: "MTP off", value: 29.45, fill: "b", note: "14.65 + 14.80", aside: "95.0%" },
          { label: "MTP on", value: 29.52, fill: "now", note: "14.70 + 14.82 · +0.2%", aside: "95.5%", strong: true },
        ],
      },
    ],
  },
  "qwen4-strata-vs-llamacpp-2026-12-09": {
    kind: "pairs",
    title: "Strata 0.2.29 against llama.cpp b13098, matched runs",
    source: "Temperature 1.0, thinking on, MTP with 2-token guesses, same client and prompt lengths. Each row has its own scale.",
    out: "public/images/blog/ai/qwen4-strata-vs-llamacpp-2026-12-09.svg",
    series: [
      { label: "Strata", fill: "a" },
      { label: "llama.cpp (the service)", fill: "now" },
    ],
    rows: [
      { label: "Write 512-token answers", unit: "tok/s", values: [25.8, 25.0], shown: ["25.8", "25.0"] },
      { label: "Read a ~512-token prompt", unit: "tok/s", values: [380, 274], shown: ["379–380", "265–274"] },
      { label: "Read a ~4K-token prompt", unit: "tok/s", values: [509, 328], shown: ["496–509", "320–328"] },
      { label: "Two at once, each stream", unit: "tok/s", values: [15.2, 18.04], shown: ["15.2 (8K context)", "18.04 (256K context)"] },
      { label: "Guesses accepted", unit: "", values: [70.6, 66.7], shown: ["70.6%", "66.7%"] },
      { label: "GPU-mapped memory", unit: "GiB, lower is better", values: [24.5, 28.2], shown: ["24.5 GiB", "28.2 GiB"] },
    ],
  },
  "qwen4-shuri-memory-2026-12-09": {
    kind: "budget",
    title: "The price is memory: Qwen4-35B-A3B on Shuri",
    source: "llama.cpp b13098, two slots of 131,072 tokens, Q8_0 KV caches, MTP on. The GTT cap is the kernel default: half of RAM.",
    out: "public/images/blog/ai/qwen4-shuri-memory-2026-12-09.svg",
    bars: [
      {
        label: "GPU-addressable memory (GTT), cap 29.8 GiB",
        total: 29.8,
        segments: [
          { label: "service: weights, KV caches, MTP", value: 26.8, shown: "26.8 GiB", fill: "now" },
          { label: "free", value: 3.0, shown: "3.0 GiB", fill: "free" },
        ],
      },
      {
        label: "System RAM, 64 GB of DDR5",
        total: 64,
        segments: [
          { label: "GPU-mapped (26.8 GiB)", value: 28.8, shown: "28.8 GB", fill: "now" },
          { label: "n-gram, CPU buffers", value: 11.7, shown: "11.7 GB", fill: "a" },
          { label: "CI virtual machine", value: 14, shown: "~14 GB", fill: "b" },
          { label: "headroom", value: 8, shown: "~8 GB", fill: "free" },
        ],
      },
    ],
  },
  "qwen4-dedicated-gpus-2026-12-09": {
    kind: "bars",
    title: "Writing speed with MTP off: the 780M against discrete cards (tok/s)",
    source: "Other people's numbers, first week of December 2026, except the 780M. Builds and quantizations differ: rough reference only.",
    out: "public/images/blog/ai/qwen4-dedicated-gpus-2026-12-09.svg",
    max: 140,
    decimals: 1,
    labelW: 300,
    groups: [
      {
        label: "",
        rows: [
          { label: "RTX 3090", value: 122.3, fill: "b", note: "936 GB/s · CUDA" },
          { label: "RTX 3090", value: 102.7, fill: "b", note: "936 GB/s · Vulkan" },
          { label: "Arc Pro B70", value: 83.6, fill: "b", note: "608 GB/s · Vulkan" },
          { label: "Arc Pro B70", value: 77.5, fill: "b", note: "608 GB/s · Strata" },
          { label: "Radeon AI PRO R9700", value: 75.9, fill: "b", note: "640 GB/s · Vulkan" },
          { label: "Radeon 780M (Shuri)", value: 18.95, decimals: 2, fill: "now", note: "~90 GB/s shared · Vulkan", strong: true },
        ],
      },
    ],
  },
};

function frame(title, desc, height, body, source) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${height}" width="${W}" height="${height}" font-family="${FONT}" role="img" aria-labelledby="t d">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>
  <rect x="1" y="1" width="${W - 2}" height="${height - 2}" rx="24" fill="${palette.surface}" stroke="${palette.ink200}" stroke-width="2"/>
  <text x="40" y="56" font-size="28" font-weight="700" fill="${palette.navy}">${esc(title)}</text>
${body}
  <text x="40" y="${height - 28}" font-size="17" fill="${palette.ink500}">${esc(source)}</text>
</svg>
`;
}

const fillOf = (key) => (key === "free" ? palette.ink100 : SERIES_FILL[key] ?? palette.ink400);

function renderBars(v) {
  const top = 92, rowH = 46, groupH = 40;
  const labelW = v.labelW ?? 330, barX = labelW + 24;
  const asideX = W - 48, barMax = W - barX - (v.asideTitle ? 400 : 300);
  const parts = [], desc = [];
  let y = top;
  for (const g of v.groups) {
    if (g.label) {
      parts.push(`  <text x="40" y="${y + 26}" font-size="19" font-weight="700" fill="${palette.ink500}">${esc(g.label)}</text>`);
      if (v.asideTitle) parts.push(`  <text x="${asideX}" y="${y + 26}" text-anchor="end" font-size="19" font-weight="700" fill="${palette.ink500}">${esc(v.asideTitle)}</text>`);
      y += groupH;
    }
    for (const r of g.rows) {
      const w = (r.value / v.max) * barMax;
      const shown = fmt(r.value, r.decimals ?? v.decimals);
      const weight = r.strong ? ' font-weight="700"' : "";
      parts.push(`  <text x="${labelW}" y="${y + 27}" text-anchor="end" font-size="21" fill="${palette.navy}"${weight}>${esc(r.label)}</text>
  <rect x="${barX}" y="${y + 8}" width="${barMax}" height="26" rx="13" fill="${palette.ink50}"/>
  <rect x="${barX}" y="${y + 8}" width="${w.toFixed(1)}" height="26" rx="13" fill="${fillOf(r.fill)}"/>
  <text x="${(barX + w + 12).toFixed(1)}" y="${y + 28}" font-size="21" font-weight="700" fill="${palette.navy}">${shown}</text>`);
      if (r.note) {
        const nx = barX + w + 12 + textWidth(shown, 21) + 16;
        parts.push(`  <text x="${nx.toFixed(1)}" y="${y + 27}" font-size="18" fill="${r.fill === "now" ? palette.amber700 : palette.ink500}"${weight}>${esc(r.note)}</text>`);
        if (nx + textWidth(r.note, 18) > (v.asideTitle ? asideX - 80 : W - 24)) console.warn(`${v.out}: note "${r.note}" may overflow`);
      }
      if (r.aside) parts.push(`  <text x="${asideX}" y="${y + 28}" text-anchor="end" font-size="21" font-weight="700" fill="${palette.navy}">${esc(r.aside)}</text>`);
      const extra = [r.note, r.aside && `${v.asideTitle} ${r.aside}`].filter(Boolean).join(", ");
      desc.push(`${g.label ? `${g.label}, ` : ""}${r.label}: ${shown}${extra ? ` (${extra})` : ""}`);
      y += rowH;
    }
    y += 10;
  }
  const height = y + 62;
  return frame(v.title, desc.join("; ") + ".", height, parts.join("\n"), v.source);
}

function renderPanels(v) {
  const top = 92, headH = 44, rowH = 54, labelW = 250;
  const gap = 36, colW = (W - 40 - labelW - gap * v.panels.length) / v.panels.length;
  const parts = [], desc = [];
  v.labels.forEach((l, i) => {
    const y = top + headH + i * rowH;
    parts.push(`  <text x="${labelW}" y="${y + 27}" text-anchor="end" font-size="21" fill="${palette.navy}"${l.now ? ' font-weight="700"' : ""}>${esc(l.label)}</text>`);
  });
  v.panels.forEach((p, pi) => {
    const x0 = labelW + gap + pi * (colW + gap);
    const barMax = colW - 84;
    parts.push(`  <text x="${x0}" y="${top + 24}" font-size="19" font-weight="700" fill="${palette.ink500}">${esc(p.title)}</text>`);
    p.values.forEach((val, i) => {
      const y = top + headH + i * rowH;
      const fill = v.labels[i].now ? SERIES_FILL.now : SERIES_FILL.b;
      parts.push(`  <rect x="${x0}" y="${y + 8}" width="${barMax}" height="26" rx="13" fill="${palette.ink50}"/>`);
      if (val == null) {
        parts.push(`  <text x="${x0 + 14}" y="${y + 27}" font-size="18" fill="${palette.ink500}">${esc(v.missing)}</text>`);
        desc.push(`${v.labels[i].label}, ${p.title}: ${v.missing}`);
        return;
      }
      const w = Math.max((val / p.max) * barMax, 26);
      const shown = fmt(val, p.decimals);
      parts.push(`  <rect x="${x0}" y="${y + 8}" width="${w.toFixed(1)}" height="26" rx="13" fill="${fill}"/>
  <text x="${(x0 + w + 10).toFixed(1)}" y="${y + 28}" font-size="20" font-weight="700" fill="${palette.navy}">${shown}</text>`);
      if (x0 + w + 10 + textWidth(shown, 20) > x0 + colW + gap - 8) console.warn(`${v.out}: value ${shown} may collide`);
      desc.push(`${v.labels[i].label}, ${p.title}: ${shown}`);
    });
  });
  const height = top + headH + v.labels.length * rowH + 66;
  return frame(v.title, desc.join("; ") + ".", height, parts.join("\n"), v.source);
}

function renderPairs(v) {
  const top = 92, legendH = 44, rowH = 96, labelW = 330;
  const barX = labelW + 24, barMax = W - barX - 260;
  const parts = [], desc = [];
  let lx = barX;
  for (const s of v.series) {
    parts.push(`  <rect x="${lx}" y="${top + 6}" width="22" height="22" rx="6" fill="${fillOf(s.fill)}"/>
  <text x="${lx + 32}" y="${top + 24}" font-size="19" fill="${palette.navy}">${esc(s.label)}</text>`);
    lx += 32 + textWidth(s.label, 19) + 40;
  }
  v.rows.forEach((r, i) => {
    const y = top + legendH + i * rowH;
    const max = Math.max(...r.values) * 1.0;
    if (i > 0) parts.push(`  <line x1="40" x2="${W - 40}" y1="${y - 6}" y2="${y - 6}" stroke="${palette.ink100}" stroke-width="2"/>`);
    parts.push(`  <text x="${labelW}" y="${y + 36}" text-anchor="end" font-size="21" font-weight="700" fill="${palette.navy}">${esc(r.label)}</text>`);
    if (r.unit) parts.push(`  <text x="${labelW}" y="${y + 62}" text-anchor="end" font-size="17" fill="${palette.ink500}">${esc(r.unit)}</text>`);
    r.values.forEach((val, si) => {
      const by = y + 8 + si * 38;
      const w = (val / max) * barMax;
      parts.push(`  <rect x="${barX}" y="${by}" width="${w.toFixed(1)}" height="28" rx="14" fill="${fillOf(v.series[si].fill)}"/>
  <text x="${(barX + w + 12).toFixed(1)}" y="${by + 21}" font-size="20" font-weight="700" fill="${palette.navy}">${esc(r.shown[si])}</text>`);
      if (barX + w + 12 + textWidth(r.shown[si], 20) > W - 24) console.warn(`${v.out}: "${r.shown[si]}" may overflow`);
    });
    desc.push(`${r.label}${r.unit ? ` (${r.unit})` : ""}: ${v.series.map((s, si) => `${s.label} ${r.shown[si]}`).join(", ")}`);
  });
  const height = top + legendH + v.rows.length * rowH + 52;
  return frame(v.title, desc.join("; ") + ".", height, parts.join("\n"), v.source);
}

function renderLines(v) {
  const top = 92, legendH = 44, plotH = 360, left = 110, right = W - 70;
  const y0 = top + legendH + 24, y1 = y0 + plotH;
  const sx = (x) => left + (x / v.xMax) * (right - left);
  const sy = (y) => y1 - (y / v.yMax) * plotH;
  const parts = [], desc = [];
  for (let t = 0; t <= v.yMax; t += 4) {
    parts.push(`  <line x1="${left}" x2="${right}" y1="${sy(t)}" y2="${sy(t)}" stroke="${t === 0 ? palette.ink200 : palette.ink100}" stroke-width="2"/>
  <text x="${left - 14}" y="${sy(t) + 6}" text-anchor="end" font-size="18" fill="${palette.ink500}">${t}</text>`);
  }
  for (const [x, label] of v.xTicks) {
    parts.push(`  <text x="${sx(x)}" y="${y1 + 30}" text-anchor="middle" font-size="18" fill="${palette.ink500}">${label}</text>`);
  }
  parts.push(`  <text x="${(left + right) / 2}" y="${y1 + 60}" text-anchor="middle" font-size="18" fill="${palette.ink500}">${esc(v.xLabel)}</text>`);
  if (v.marker) {
    const mx = sx(v.marker.x);
    parts.push(`  <line x1="${mx}" x2="${mx}" y1="${y0}" y2="${y1}" stroke="${palette.amber700}" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="${mx - 12}" y="${y0 + 22}" text-anchor="end" font-size="18" fill="${palette.amber700}">${esc(v.marker.label)}</text>`);
    desc.push(v.marker.label);
  }
  let lx = left;
  v.series.forEach((s, si) => {
    const color = LINE_FILL[s.fill];
    const shape = si === 0
      ? (x, y) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="${color}"/>`
      : (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${color}"/>`;
    parts.push(`  ${shape(lx + 10, top + 18)}
  <text x="${lx + 30}" y="${top + 24}" font-size="19" fill="${palette.navy}">${esc(s.label)}</text>`);
    lx += 30 + textWidth(s.label, 19) + 44;
    const d = s.points.map(([x, y], i) => `${i ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join(" ");
    parts.push(`  <path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"${si === 0 ? ' stroke-dasharray="10 8"' : ""}/>`);
    s.points.forEach(([x, y]) => {
      const px = sx(x), py = sy(y);
      const shown = fmt(y, s.decimals);
      // f16 labels sit above the line, Q8_0 labels below, so they never meet.
      const ty = si === 0 ? py - 18 : py + 34;
      // The last point sits beside the marker line, so its label moves left.
      const last = x >= v.xMax;
      const anchor = x === 0 ? "start" : last ? "end" : "middle";
      parts.push(`  ${shape(px, py)}
  <text x="${px + (x === 0 ? 4 : last ? -36 : 0)}" y="${ty}" text-anchor="${anchor}" font-size="20" font-weight="700" fill="${palette.navy}">${shown}</text>`);
      desc.push(`${s.label} at ${x.toLocaleString("en-US")} tokens: ${shown}`);
    });
  });
  const height = y1 + 120;
  return frame(v.title, desc.join("; ") + ".", height, parts.join("\n"), v.source);
}

function renderBudget(v) {
  const top = 92, barH = 56, blockH = 190, x0 = 40, barW = W - 80;
  const parts = [], desc = [];
  v.bars.forEach((b, bi) => {
    const y = top + bi * blockH;
    parts.push(`  <text x="${x0}" y="${y + 26}" font-size="21" font-weight="700" fill="${palette.navy}">${esc(b.label)}</text>
  <rect x="${x0}" y="${y + 44}" width="${barW}" height="${barH}" rx="14" fill="${palette.ink50}" stroke="${palette.ink200}" stroke-width="2"/>`);
    let x = x0;
    const labels = [];
    b.segments.forEach((s) => {
      const w = (s.value / b.total) * barW;
      if (s.fill !== "free") parts.push(`  <rect x="${x.toFixed(1)}" y="${y + 44}" width="${w.toFixed(1)}" height="${barH}" fill="${fillOf(s.fill)}" stroke="${palette.surface}" stroke-width="3"/>`);
      labels.push({ x, w, s });
      x += w;
    });
    // Values sit inside each segment; the names go below, left-aligned to it.
    labels.forEach(({ x, w, s }, li) => {
      const dark = s.fill === "a" || s.fill === "b";
      const inside = textWidth(s.shown, 20) + 24 < w;
      const vx = inside ? x + 14 : x + w + 10;
      parts.push(`  <text x="${vx.toFixed(1)}" y="${y + 80}" font-size="20" font-weight="700" fill="${dark && inside ? palette.surface : palette.navy}">${esc(s.shown)}</text>`);
      parts.push(`  <line x1="${(x + 2).toFixed(1)}" x2="${(x + 2).toFixed(1)}" y1="${y + 104}" y2="${y + 120}" stroke="${palette.ink400}" stroke-width="2"/>
  <text x="${(x + 10).toFixed(1)}" y="${y + 138}" font-size="18" fill="${palette.ink600}">${esc(s.label)}</text>`);
      if (x + 10 + textWidth(s.label, 18) > (labels[li + 1]?.x ?? W - 24)) console.warn(`${v.out}: label "${s.label}" may collide`);
    });
    desc.push(`${b.label}: ${b.segments.map((s) => `${s.label} ${s.shown}`).join(", ")}`);
  });
  const height = top + v.bars.length * blockH + 40;
  return frame(v.title, desc.join("; ") + ".", height, parts.join("\n"), v.source);
}

function renderFiles(v) {
  const top = 100, rowH = 170, fileX = 40, fileW = 470, placeX = 700, placeW = 460, boxH = 136;
  const parts = [], desc = [];
  v.places.forEach((p, i) => {
    const y = top + i * rowH;
    const fill = p.now ? palette.amber50 : palette.ink50;
    const stroke = p.now ? palette.amber500 : palette.ink200;
    parts.push(`  <rect x="${placeX}" y="${y}" width="${placeW}" height="${boxH}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
  <text x="${placeX + 28}" y="${y + 52}" font-size="24" font-weight="700" fill="${palette.navy}">${esc(p.name)}</text>
  <text x="${placeX + 28}" y="${y + 88}" font-size="18" fill="${palette.ink600}">${esc(p.detail)}</text>`);
  });
  v.files.forEach((f, i) => {
    const y = top + i * rowH;
    parts.push(`  <rect x="${fileX}" y="${y}" width="${fileW}" height="${boxH}" rx="18" fill="${palette.surface}" stroke="${palette.ink400}" stroke-width="2"/>
  <text x="${fileX + 28}" y="${y + 44}" font-size="23" font-weight="700" fill="${palette.navy}">${esc(f.name)}</text>
  <text x="${fileX + fileW - 28}" y="${y + 44}" text-anchor="end" font-size="23" font-weight="700" fill="${palette.navy}">${esc(f.size)}</text>
  <text x="${fileX + 28}" y="${y + 76}" font-size="18" fill="${palette.ink600}">${esc(f.detail)}</text>
  <rect x="${fileX + 28}" y="${y + 92}" width="${fileW - 56}" height="30" rx="15" fill="${palette.ink50}"/>
  <text x="${fileX + 44}" y="${y + 113}" font-size="17" fill="${palette.ink600}">${esc(f.inner)}</text>`);
    const ty = top + f.to * rowH + boxH / 2;
    const fy = y + boxH / 2;
    const ax = fileX + fileW + 6, bx = placeX - 10;
    parts.push(`  <path d="M${ax} ${fy} L${bx - 8} ${ty}" stroke="${palette.ink500}" stroke-width="3"/>
  <path d="M${bx - 14} ${ty - 9} L${bx} ${ty} L${bx - 14} ${ty + 9} Z" fill="${palette.ink500}"/>`);
    desc.push(`${f.name}, ${f.size}, ${f.detail}, ${f.inner}: goes to ${v.places[f.to].name} (${v.places[f.to].detail})`);
  });
  const fy = top + v.places.length * rowH + 4;
  parts.push(`  <text x="40" y="${fy + 20}" font-size="19" fill="${palette.ink600}">${esc(v.footer)}</text>`);
  desc.push(v.footer);
  const height = fy + 86;
  return frame(v.title, desc.join("; "), height, parts.join("\n"), v.source);
}

const RENDERERS = { bars: renderBars, panels: renderPanels, pairs: renderPairs, lines: renderLines, budget: renderBudget, files: renderFiles };

export function renderVisual(key) {
  const v = VISUALS[key];
  return RENDERERS[v.kind](v);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const key of Object.keys(VISUALS)) {
    writeFileSync(join(repoRoot, VISUALS[key].out), renderVisual(key));
    console.log(`Wrote ${VISUALS[key].out}`);
  }
}
