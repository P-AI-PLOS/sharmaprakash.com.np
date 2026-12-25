#!/usr/bin/env node
// Renders the Artificial Analysis Intelligence Index comparison used in the
// Local Model Benchmarks series as a static SVG. The numbers are copied from
// artificialanalysis.ai on the date in CHARTS; update them by adding a new
// chart entry rather than editing a published one.
//
//   node scripts/images/render-model-index-chart.mjs
//
// Each chart is written twice: `<name>.svg` for wide screens and
// `<name>.mobile.svg` for phones (see the phone-variant notes in
// render-benchmark-visuals.mjs). Both carry the same <title>.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { frameMobile, mobileBarRow, mobileOut } from "./render-benchmark-visuals.mjs";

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

export const CHARTS = {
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
  "qwen4-shuri-tuning-2026-12-09": {
    title: "Qwen4-35B-A3B on Shuri · one request, tok/s",
    source: "Measured on Shuri, 9 December 2026: service settings, temperature 1.0, three prompts, two runs each.",
    out: "public/images/blog/ai/qwen4-shuri-tuning-2026-12-09.svg",
    max: 40,
    decimals: 2,
    rows: [
      { label: "Install day, MTP off", value: 18.87, note: "llama.cpp b12973" },
      { label: "+ updated MTP layer", value: 24.32, note: "+29%" },
      { label: "+ llama.cpp b13098", value: 26.8, note: "+10%" },
      { label: "+ probabilistic drafting", value: 27.64, local: "+3% · runs on Shuri now" },
    ],
  },
  "qwen4-long-mtp-2026-12-10": {
    title: "Long reasoning answers on Shuri · one request, tok/s",
    source: "Shuri, 10 December 2026: llama.cpp b13098, thinking on, temperature 1.0, three 14.6K–16.4K-token answers.",
    out: "public/images/blog/ai/qwen4-long-mtp-2026-12-10.svg",
    max: 30,
    decimals: 2,
    rows: [
      { label: "MTP off · whole answer", value: 17.83, note: "17.80–17.88" },
      { label: "MTP on · whole answer", value: 25.7, local: "+44%" },
      { label: "MTP off · 8K–16K tokens in", value: 17.43, note: "17.34–17.59" },
      { label: "MTP on · 8K–16K tokens in", value: 25.55, local: "+47%, no fade" },
    ],
  },
  "aa-open-weights-index-2026-12-09": {
    title: "Open-weights models · Intelligence Index v5.0.2",
    source: "Source: artificialanalysis.ai/models/open-source, read 9 December 2026. Labels show total / active parameters.",
    out: "public/images/blog/ai/aa-open-weights-index-2026-12-09.svg",
    rows: [
      { label: "Kimi K3.1 Pro", value: 47, note: "2.8T / 104B" },
      { label: "Amazon Ergo", value: 38, note: "1.1T / 55B" },
      { label: "Tencent Hy4", value: 35, note: "774B / 50.2B" },
      { label: "Ling 3.2 Flash", value: 33, note: "560B / 25B" },
      { label: "DeepSeek V4.1 Flash (Max)", value: 32, note: "552B / 16B" },
      { label: "Inkling 2 Small", value: 31, note: "594B / 17B" },
      { label: "Mistral Large 4 (High)", value: 26, note: "1.1T / 52B" },
      { label: "Qwen4-35B-A3B Xhigh", value: 25, local: "35B / 3B · runs on Shuri" },
      { label: "K2 Horizon 375B A23B", value: 18, note: "375B / 23B" },
      { label: "Beam 1.0", value: 18, note: "501B / 23B" },
      { label: "Nemotron 3.5 Super VL", value: 14, note: "120B / 12B" },
    ],
  },
  "aa-intelligence-index-2026-12-19": {
    title: "Artificial Analysis Intelligence Index v5.1",
    source: "Source: artificialanalysis.ai/models, read 19 December 2026. Hosted endpoints, at the reasoning settings shown.",
    out: "public/images/blog/ai/aa-intelligence-index-2026-12-19.svg",
    rows: [
      { label: "Claude Fable 5.2 Max", value: 62 },
      { label: "GPT-6.3 Astra Max", value: 61 },
      { label: "Gemini 4 Neon Xhigh", value: 59 },
      { label: "Claude Opus 5.5 Max", value: 55 },
      { label: "GPT-6.2 Sol Max", value: 54 },
      { label: "Grok 4.7 Xhigh", value: 34 },
      { label: "Muse Glimmer 1.5 Xhigh", value: 31 },
      { label: "Qwen4-35B-A3B Xhigh", value: 24, local: "35B / 3B · runs on Shuri" },
    ],
  },
  "aa-open-weights-index-2026-12-19": {
    title: "Open-weights models · Intelligence Index v5.1",
    source: "Source: artificialanalysis.ai/models/open-source, read 19 December 2026. Labels show total parameters; Cascade-3 was not listed.",
    out: "public/images/blog/ai/aa-open-weights-index-2026-12-19.svg",
    rows: [
      { label: "Kimi K3.1 Pro", value: 43, note: "2.8T" },
      { label: "DeepSeek V4.1 Flash 1214 (max)", value: 38, note: "552B" },
      { label: "Mistral 5 Flash (max)", value: 37, note: "422B" },
      { label: "Amazon Ergo", value: 35, note: "1.1T" },
      { label: "Tencent Hy4", value: 32, note: "774B" },
      { label: "Muse Glimmer 1.5 Xhigh", value: 31, note: "30B dense" },
      { label: "Inkling 2 Small", value: 28, note: "594B" },
      { label: "Qwen4-35B-A3B Xhigh", value: 24, local: "35B / 3B · runs on Shuri" },
      { label: "Beam 1.0", value: 15, note: "501B" },
      { label: "Nemotron 3.5 Super VL", value: 13, note: "120B" },
    ],
  },
  "aa-intelligence-index-2026-12-25": {
    title: "Artificial Analysis Intelligence Index v5.1.1",
    source: "Source: artificialanalysis.ai, read 25 December 2026. Hosted endpoints, at the reasoning settings shown.",
    out: "public/images/blog/ai/aa-intelligence-index-2026-12-25.svg",
    rows: [
      { label: "Claude Opus 5.6 Max", value: 65 },
      { label: "Claude Fable 5.2 Max", value: 62 },
      { label: "GPT-6.3 Astra Max", value: 61 },
      { label: "Gemini 4 Neon Xhigh", value: 59 },
      { label: "Claude Sonnet 5.6 Max", value: 59 },
      { label: "GPT-6.2 Sol Max", value: 54 },
      { label: "DeepSeek V4.1 Flash 1214 Max", value: 40, note: "open weights" },
      { label: "Claude Haiku 5.5 Max", value: 34 },
      { label: "DeepSeek V4.1 Flash 1017 Max", value: 31, note: "open weights" },
      { label: "GLM-5.3-Flash Max", value: 26, note: "open weights" },
    ],
  },
  "aa-open-weights-index-2026-12-25": {
    title: "Open-weights models · Intelligence Index v5.1.1",
    source: "Source: artificialanalysis.ai, read 25 December 2026. Total / active parameters. GLM-5.3-Flash is from its own model page.",
    out: "public/images/blog/ai/aa-open-weights-index-2026-12-25.svg",
    rows: [
      { label: "Kimi K3.1 Pro Max", value: 43, note: "2.8T / 104B" },
      { label: "DeepSeek V4.1 Flash 1214 Max", value: 40, note: "552B / 16B" },
      { label: "GLM-5.4 Max", value: 37, note: "754B / 40B" },
      { label: "Mistral 5 Flash Max", value: 37, note: "422B / 24B" },
      { label: "Amazon Ergo", value: 35, note: "1.1T / 55B" },
      { label: "Tencent Hy4", value: 32, note: "774B / 50.2B" },
      { label: "Muse Glimmer 1.5 Xhigh", value: 31, note: "30B" },
      { label: "Inkling 2 Small", value: 28, note: "594B / 17B" },
      { label: "GLM-5.3-Flash Max", value: 26, note: "320B / 18B" },
      { label: "Qwen4-35B-A3B Xhigh", value: 24, note: "35B / 3B" },
      { label: "Beam 1.0", value: 15, note: "501B / 23B" },
      { label: "Nemotron 3.5 Super VL", value: 13, note: "120B / 12B" },
    ],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const titleOf = (chart) => `${esc(chart.title)}: ${chart.rows.map((r) => `${r.label} ${r.value}`).join(", ")}`;

export function renderChart(chart) {
  const width = 1200;
  const top = 96;
  const rowH = 52;
  const labelW = 330;
  const barX = labelW + 24;
  const barMax = width - barX - 210;
  const max = chart.max ?? 70;
  const height = top + chart.rows.length * rowH + 70;
  const rows = chart.rows.map((r, i) => {
    const y = top + i * rowH;
    const w = (r.value / max) * barMax;
    const fill = r.local ? palette.amber500 : palette.ink400;
    const shown = chart.decimals ? r.value.toFixed(chart.decimals) : String(r.value);
    const noteX = barX + w + 12 + shown.length * 13 + 18;
    const noteText = r.local ?? r.note;
    const note = noteText
      ? `<text x="${noteX}" y="${y + 27}" font-size="18" fill="${r.local ? palette.amber700 : palette.ink500}"${r.local ? ' font-weight="700"' : ""}>${esc(noteText)}</text>`
      : "";
    return `<text x="${labelW}" y="${y + 27}" text-anchor="end" font-size="21" fill="${palette.navy}"${r.local ? ' font-weight="700"' : ""}>${esc(r.label)}</text>
  <rect x="${barX}" y="${y + 8}" width="${barMax}" height="26" rx="13" fill="${palette.ink100}"/>
  <rect x="${barX}" y="${y + 8}" width="${w.toFixed(1)}" height="26" rx="13" fill="${fill}"/>
  <text x="${barX + w + 12}" y="${y + 28}" font-size="21" font-weight="700" fill="${palette.navy}">${shown}</text>
  ${note}`;
  }).join("\n  ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Inter, Arial, Helvetica, sans-serif" role="img" aria-labelledby="t">
  <title id="t">${titleOf(chart)}</title>
  <rect width="${width}" height="${height}" rx="24" fill="${palette.surface}" stroke="${palette.ink200}" stroke-width="2"/>
  <text x="40" y="56" font-size="28" font-weight="700" fill="${palette.navy}">${esc(chart.title)}</text>
  ${rows}
  <text x="40" y="${height - 28}" font-size="17" fill="${palette.ink500}">${esc(chart.source)}</text>
</svg>
`;
  return svg;
}

export function renderChartMobile(chart) {
  const max = chart.max ?? 70;
  const shown = (r) => (chart.decimals ? r.value.toFixed(chart.decimals) : String(r.value));
  const valueRoom = Math.max(...chart.rows.map((r) => shown(r).length * 22 * 0.56)) + 24;
  return frameMobile(chart.title, null, (y0) => {
    const parts = [];
    let y = y0;
    for (const r of chart.rows) {
      const row = mobileBarRow({
        y, label: r.label, strong: Boolean(r.local), value: r.value, max, shown: shown(r),
        fill: r.local ? palette.amber500 : palette.ink400,
        note: r.local ?? r.note, noteFill: r.local ? palette.amber700 : palette.ink500, valueRoom,
      });
      parts.push(row.svg);
      y = row.y;
    }
    return { svg: parts.join("\n"), y: y - 18 };
  }, chart.source, titleOf(chart));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const chart of Object.values(CHARTS)) {
    writeFileSync(join(repoRoot, chart.out), renderChart(chart));
    writeFileSync(join(repoRoot, mobileOut(chart.out)), renderChartMobile(chart));
    console.log(`Wrote ${chart.out} and ${mobileOut(chart.out)}`);
  }
}
