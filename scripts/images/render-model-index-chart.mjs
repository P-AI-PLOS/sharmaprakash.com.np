#!/usr/bin/env node
// Renders the Artificial Analysis Intelligence Index comparison used in the
// Local Model Benchmarks series as a static SVG. The numbers are copied from
// artificialanalysis.ai on the date in CHARTS; update them by adding a new
// chart entry rather than editing a published one.
//
//   node scripts/images/render-model-index-chart.mjs
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

// Same values as palette in render-ai-header.mjs.
const palette = {
  surface: "#FFFFFF",
  ink100: "#E2E8F0",
  ink200: "#CBD5E1",
  ink400: "#64748B",
  ink500: "#475569",
  navy: "#1E293B",
  amber500: "#F59E0B",
  amber700: "#B45309",
};

const CHARTS = {
  "aa-intelligence-index-2026-12-09": {
    title: "Artificial Analysis Intelligence Index v5.0.2",
    source: "Source: artificialanalysis.ai, read 9 December 2026. Hosted endpoints, at the reasoning settings shown.",
    out: "public/images/blog/ai/aa-intelligence-index-2026-12-09.svg",
    rows: [
      { label: "Claude Fable 5.2 Max", value: 65 },
      { label: "GPT-6.2 Astra Max", value: 62 },
      { label: "Gemini 4 Neon Xhigh", value: 62 },
      { label: "Claude Opus 5.5 Max", value: 59 },
      { label: "GPT-6.2 Sol Max", value: 57 },
      { label: "Claude Sonnet 5.5 Max", value: 55 },
      { label: "Claude Haiku 5.5 Max", value: 37 },
      { label: "Grok 4.7 Xhigh", value: 35 },
      { label: "Qwen4-35B-A3B Xhigh", value: 25, local: "runs on Shuri now" },
      { label: "Inkling 2 Mini", value: 20, local: "ran on Shuri before" },
    ],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const chart of Object.values(CHARTS)) {
  const width = 1200;
  const top = 96;
  const rowH = 52;
  const labelW = 330;
  const barX = labelW + 24;
  const barMax = width - barX - 210;
  const max = 70;
  const height = top + chart.rows.length * rowH + 70;
  const rows = chart.rows.map((r, i) => {
    const y = top + i * rowH;
    const w = (r.value / max) * barMax;
    const fill = r.local ? palette.amber500 : palette.ink400;
    const note = r.local
      ? `<text x="${barX + w + 62}" y="${y + 27}" font-size="18" fill="${palette.amber700}" font-weight="700">${esc(r.local)}</text>`
      : "";
    return `<text x="${labelW}" y="${y + 27}" text-anchor="end" font-size="21" fill="${palette.navy}"${r.local ? ' font-weight="700"' : ""}>${esc(r.label)}</text>
  <rect x="${barX}" y="${y + 8}" width="${barMax}" height="26" rx="13" fill="${palette.ink100}"/>
  <rect x="${barX}" y="${y + 8}" width="${w.toFixed(1)}" height="26" rx="13" fill="${fill}"/>
  <text x="${barX + w + 12}" y="${y + 28}" font-size="21" font-weight="700" fill="${palette.navy}">${r.value}</text>
  ${note}`;
  }).join("\n  ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Inter, Arial, Helvetica, sans-serif" role="img" aria-labelledby="t">
  <title id="t">${esc(chart.title)}: ${chart.rows.map((r) => `${r.label} ${r.value}`).join(", ")}</title>
  <rect width="${width}" height="${height}" rx="24" fill="${palette.surface}" stroke="${palette.ink200}" stroke-width="2"/>
  <text x="40" y="56" font-size="28" font-weight="700" fill="${palette.navy}">${esc(chart.title)}</text>
  ${rows}
  <text x="40" y="${height - 28}" font-size="17" fill="${palette.ink500}">${esc(chart.source)}</text>
</svg>
`;
  writeFileSync(join(repoRoot, chart.out), svg);
  console.log(`Wrote ${chart.out}`);
}
