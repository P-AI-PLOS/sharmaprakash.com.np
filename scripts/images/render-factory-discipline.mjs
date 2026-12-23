#!/usr/bin/env node
// Draws the four diagrams in the software factory post, each with the phone
// variant that rehype-responsive-charts.mjs serves below 640 px.
//
//   node scripts/images/render-factory-discipline.mjs
//
// Every label is also in the SVG title and in the post's alt text.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { palette as p } from "./render-benchmark-visuals.mjs";

const out = join(fileURLToPath(new URL("../..", import.meta.url)), "public/images/blog/ai");
const FONT = "Inter, Arial, Helvetica, sans-serif";
const MONO = "ui-monospace, Menlo, Consolas, monospace";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const svg = (w, h, title, body, fill = p.surface, stroke = p.ink200) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}" role="img" aria-labelledby="t">
  <title id="t">${esc(title)}</title>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
  ${body}
</svg>
`;
const text = (x, y, s, { size = 22, weight = 400, fill = p.navy, anchor = "start", font = FONT } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" font-family="${font}" xml:space="preserve">${esc(s)}</text>`;
const box = (x, y, w, h, lines, { fill = p.surface, stroke = p.ink200, ink = p.navy, size = 21 } = {}) => {
  const first = y + h / 2 - ((lines.length - 1) * size * 1.25) / 2 + size * 0.35;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
    lines.map((l, i) => text(x + w / 2, first + i * size * 1.25, l, { size, weight: 600, fill: ink, anchor: "middle" })).join("");
};
const right = (x1, x2, y, c = p.ink400) => `<path d="M${x1} ${y}H${x2 - 9}" stroke="${c}" stroke-width="3" fill="none"/><path d="M${x2 - 11} ${y - 7}L${x2} ${y}L${x2 - 11} ${y + 7}Z" fill="${c}"/>`;
const down = (x, y1, y2, c = p.ink400) => `<path d="M${x} ${y1}V${y2 - 9}" stroke="${c}" stroke-width="3" fill="none"/><path d="M${x - 7} ${y2 - 11}L${x} ${y2}L${x + 7} ${y2 - 11}Z" fill="${c}"/>`;

const amber = { fill: p.amber100, stroke: p.amber500 };
const dim = { fill: p.ink50, stroke: p.ink200 };

function rescue() {
  const title = "Rescue the job: it fails, I finish it by hand, the next job fails at the same place, and round again. Fix the factory: the job fails, the factory is fixed, the same job runs again, and the hole is closed for every job after.";
  const a = [["A job fails"], ["I finish it", "by hand"], ["The next job fails", "at the same place"]];
  const b = [["A job fails"], ["The factory", "gets fixed"], ["The same job", "runs again"], ["Closed for every", "job after"]];
  let d = text(48, 62, "Rescue the job", { size: 28, weight: 700 }) + text(48, 94, "It always stops at the part that is you.", { size: 20, fill: p.ink500 });
  a.forEach((l, i) => { d += box(48 + i * 282, 122, 236, 84, l, dim); if (i) d += right(48 + i * 282 - 46, 48 + i * 282, 164); });
  d += `<path d="M730 206V240H166V217" stroke="${p.ink400}" stroke-width="3" stroke-dasharray="7 7" fill="none"/><path d="M159 219L166 208L173 219Z" fill="${p.ink400}"/>` + text(448, 268, "and round again", { size: 19, fill: p.ink500, anchor: "middle" });
  d += text(48, 346, "Fix the factory", { size: 28, weight: 700, fill: p.amber700 }) + text(48, 378, "It fails once, for everyone.", { size: 20, fill: p.ink500 });
  b.forEach((l, i) => { d += box(48 + i * 282, 406, 236, 84, l, i ? amber : dim); if (i) d += right(48 + i * 282 - 46, 48 + i * 282, 448, p.amber600); });
  let m = text(28, 52, "Rescue the job", { size: 27, weight: 700 }) + text(28, 84, "It always stops at the part that is you.", { size: 20, fill: p.ink500 });
  a.forEach((l, i) => { m += box(28, 106 + i * 108, 420, 78, l, { ...dim, size: 22 }); if (i) m += down(238, 106 + i * 108 - 30, 106 + i * 108); });
  m += `<path d="M448 361H492V145H459" stroke="${p.ink400}" stroke-width="3" stroke-dasharray="7 7" fill="none"/><path d="M461 138L450 145L461 152Z" fill="${p.ink400}"/>`;
  m += text(28, 474, "Fix the factory", { size: 27, weight: 700, fill: p.amber700 }) + text(28, 506, "It fails once, for everyone.", { size: 20, fill: p.ink500 });
  b.forEach((l, i) => { m += box(28, 528 + i * 108, 484, 78, l, { ...(i ? amber : dim), size: 22 }); if (i) m += down(270, 528 + i * 108 - 30, 528 + i * 108, p.amber600); });
  return [svg(1200, 540, title, d), svg(540, 960, title, m)];
}

function oneStep() {
  const title = "Six steps of a job: request, fresh copy, the model writes the change, your tests, approve or merge, record. Ordinary software runs five of them the same way every time. The model works inside one.";
  const s = [["Request"], ["Fresh copy"], ["The model writes", "the change"], ["Your tests"], ["Approve", "or merge"], ["Record"]];
  const dark = { fill: "#28364B", stroke: p.ink500, ink: "#FFFFFF" };
  const hot = { fill: p.amber500, stroke: p.amber500, ink: p.navy };
  const w = [146, 156, 220, 156, 146, 140];
  let x = 48, d = text(48, 66, "Boring software in charge, surprising software inside", { size: 28, weight: 700, fill: "#FFFFFF" });
  s.forEach((l, i) => { const h = i === 2 ? 128 : 92; d += box(x, 180 - h / 2, w[i], h, l, { ...(i === 2 ? hot : dark), size: 20 }); if (i < 5) d += right(x + w[i], x + w[i] + 28, 180, p.ink200); x += w[i] + 28; });
  d += `<circle cx="58" cy="298" r="9" fill="#28364B" stroke="${p.ink200}" stroke-width="2"/>` + text(78, 305, "Ordinary software. The same steps, in the same order, every time.", { size: 20, fill: p.ink100 });
  d += `<circle cx="760" cy="298" r="9" fill="${p.amber500}"/>` + text(780, 305, "The model. Judgement lives here.", { size: 20, fill: p.ink100 });
  let m = text(28, 52, "Boring software in charge,", { size: 27, weight: 700, fill: "#FFFFFF" }) + text(28, 86, "surprising software inside", { size: 27, weight: 700, fill: "#FFFFFF" }), y = 116;
  s.forEach((l, i) => { const h = i === 2 ? 104 : 66; m += box(i === 2 ? 28 : 70, y, i === 2 ? 484 : 400, h, [l.join(" ")], { ...(i === 2 ? hot : dark), size: 23 }); y += h; if (i < 5) { m += down(270, y, y + 28, p.ink200); y += 28; } });
  m += `<circle cx="38" cy="${y + 41}" r="9" fill="#28364B" stroke="${p.ink200}" stroke-width="2"/>` + text(58, y + 48, "Ordinary software, the same every time", { size: 20, fill: p.ink100 }) + `<circle cx="38" cy="${y + 77}" r="9" fill="${p.amber500}"/>` + text(58, y + 84, "The model. Judgement lives here.", { size: 20, fill: p.ink100 });
  return [svg(1200, 350, title, d, p.navy, p.navy), svg(540, y + 114, title, m, p.navy, p.navy)];
}

function newModel() {
  const title = "When a better model arrives. Built on prompts: agents, skills, prompts, workarounds and hooks all need another look. Built on flow: one line changes, from model = qwen4 to model = claude-sonnet, and the factory stays as it is.";
  const items = ["agents", "skills", "prompts", "workarounds", "hooks"];
  const chips = (x0, y0, max) => { let x = x0, y = y0, r = ""; for (const t of items) { const w = t.length * 12.4 + 40; if (x + w > max) { x = x0; y += 62; } r += `<rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="${p.ink50}" stroke="${p.ink200}" stroke-width="2"/>` + text(x + w / 2, y + 30, t, { size: 20, fill: p.ink600, anchor: "middle" }); x += w + 14; } return r; };
  const diff = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="118" rx="14" fill="${p.navy}"/>` + text(x + 24, y + 48, '- model = "qwen4"', { size: 21, fill: p.ink200, font: MONO }) + text(x + 24, y + 86, '+ model = "claude-sonnet"', { size: 21, weight: 700, fill: "#FBBF24", font: MONO });
  const d = text(48, 62, "A better model arrives", { size: 28, weight: 700 }) +
    text(48, 118, "Built on prompts", { size: 23, weight: 700 }) + text(48, 148, "All of it needs another look.", { size: 20, fill: p.ink500 }) + chips(48, 176, 560) +
    `<path d="M600 96V318" stroke="${p.ink100}" stroke-width="2"/>` +
    text(648, 118, "Built on flow", { size: 23, weight: 700, fill: p.amber700 }) + text(648, 148, "One line changes. The factory does not.", { size: 20, fill: p.ink500 }) + diff(648, 176, 504);
  const m = text(28, 52, "A better model arrives", { size: 27, weight: 700 }) +
    text(28, 104, "Built on prompts", { size: 23, weight: 700 }) + text(28, 134, "All of it needs another look.", { size: 20, fill: p.ink500 }) + chips(28, 156, 512) +
    text(28, 326, "Built on flow", { size: 23, weight: 700, fill: p.amber700 }) + text(28, 356, "One line changes. The factory does not.", { size: 20, fill: p.ink500 }) + diff(28, 378, 484);
  return [svg(1200, 344, title, d), svg(540, 526, title, m)];
}

function waiting() {
  const title = "One production error, drawn to scale: about 10 hours waiting for a person to assign it, then 13 minutes for the factory to answer it.";
  const draw = (w, pad, size) => { const full = w - pad * 2, work = Math.max((full * 13) / 613, 8), wait = full - work - 4; const y = size > 27 ? 112 : 128;
    return text(pad, 56, "Where the time went", { size, weight: 700 }) + text(pad, size > 27 ? 88 : 90, "One production error, drawn to scale", { size: 20, fill: p.ink500 }) +
      `<rect x="${pad}" y="${y}" width="${wait}" height="76" rx="10" fill="${p.ink100}"/>` + text(pad + 22, y + 47, "About 10 hours, waiting for me", { size: 23, weight: 600, fill: p.ink600 }) +
      `<rect x="${pad + wait + 4}" y="${y}" width="${work}" height="76" rx="3" fill="${p.amber500}"/>` +
      `<path d="M${w - pad - work / 2} ${y + 82}V${y + 104}" stroke="${p.amber600}" stroke-width="3"/>` + text(w - pad, y + 130, "13 minutes, the factory", { size: 23, weight: 700, fill: p.amber700, anchor: "end" }); };
  return [svg(1200, 272, title, draw(1200, 48, 28)), svg(540, 288, title, draw(540, 28, 27))];
}

for (const [name, draw] of Object.entries({ "factory-rescue-or-fix": rescue, "factory-one-model-step": oneStep, "factory-new-model": newModel, "factory-where-time-went": waiting })) {
  const [wide, phone] = draw();
  writeFileSync(join(out, `${name}.svg`), wide);
  writeFileSync(join(out, `${name}.mobile.svg`), phone);
  console.log(name);
}
