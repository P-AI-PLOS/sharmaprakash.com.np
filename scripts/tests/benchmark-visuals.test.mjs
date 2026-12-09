import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { VISUALS, renderVisual } from "../images/render-benchmark-visuals.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const postsDir = join(root, "src/content/posts");
const posts = readdirSync(postsDir).map((f) => readFileSync(join(postsDir, f), "utf8")).join("\n");

test("committed benchmark SVGs match the script, so they can be regenerated", () => {
  for (const [key, v] of Object.entries(VISUALS)) {
    assert.ok(v.out.endsWith(`${key}.svg`), `${key}: file name matches the dated key`);
    assert.match(key, /-\d{4}-\d{2}-\d{2}$/, `${key}: dated`);
    assert.equal(readFileSync(join(root, v.out), "utf8"), renderVisual(key), `${key}: rerun render-benchmark-visuals.mjs`);
  }
});

test("each SVG is accessible and its description carries every plotted value", () => {
  for (const key of Object.keys(VISUALS)) {
    const svg = renderVisual(key);
    assert.match(svg, /role="img" aria-labelledby="t d"/);
    const desc = svg.match(/<desc id="d">([^<]+)<\/desc>/)?.[1];
    assert.ok(desc, `${key}: has a desc`);
    const values = [...svg.matchAll(/font-weight="700" fill="#1E293B">([\d.,–~ ]+(?:GiB|GB|%)?)<\/text>/g)].map((m) => m[1].trim());
    for (const value of values) assert.ok(desc.includes(value), `${key}: desc lacks ${value}`);
  }
});

test("every benchmark visual is used in a post, with alt text", () => {
  for (const v of Object.values(VISUALS)) {
    const path = `/${v.out.replace(/^public\//, "")}`;
    const embed = posts.match(new RegExp(`!\\[([^\\]]{80,})\\]\\(${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\)`));
    assert.ok(embed, `${path}: embedded with substantial alt text`);
  }
});

// Phone variants -------------------------------------------------------------
import { CHARTS, renderChart, renderChartMobile } from "../images/render-model-index-chart.mjs";
import { MOBILE_W, mobileOut, renderMobileVisual } from "../images/render-benchmark-visuals.mjs";
import rehypeResponsiveCharts, { MOBILE_CHART_MEDIA } from "../../src/plugins/rehype-responsive-charts.mjs";

const titleOf = (svg) => svg.match(/<title id="t">([^<]+)<\/title>/)?.[1];
const descOf = (svg) => svg.match(/<desc id="d">([^<]+)<\/desc>/)?.[1];
const widthOf = (svg) => Number(svg.match(/viewBox="0 0 (\d+) /)?.[1]);
const boldValues = (svg) => [...svg.matchAll(/font-weight="700" fill="#1E293B">([\d.,–~ ]+(?:GiB|GB|%)?)<\/text>/g)].map((m) => m[1].trim());

const allCharts = [
  ...Object.entries(VISUALS).map(([key, v]) => ({ name: key, out: v.out, desktop: renderVisual(key), mobile: renderMobileVisual(key) })),
  ...Object.entries(CHARTS).map(([key, c]) => ({ name: key, out: c.out, desktop: renderChart(c), mobile: renderChartMobile(c) })),
];

test("committed model-index SVGs match the script", () => {
  for (const [key, c] of Object.entries(CHARTS)) {
    assert.equal(readFileSync(join(root, c.out), "utf8"), renderChart(c), `${key}: rerun render-model-index-chart.mjs`);
  }
});

test("every chart has a committed phone variant that matches its script", () => {
  for (const c of allCharts) {
    const out = mobileOut(c.out);
    assert.ok(out.endsWith(".mobile.svg"), `${c.name}: variant name`);
    assert.equal(readFileSync(join(root, out), "utf8"), c.mobile, `${c.name}: rerun the render script for ${out}`);
    assert.equal(widthOf(c.mobile), MOBILE_W, `${c.name}: phone variant is ${MOBILE_W} wide`);
    assert.ok(widthOf(c.desktop) > MOBILE_W, `${c.name}: desktop chart is the wide one`);
  }
});

test("phone variants carry the same title, description and values as the desktop chart", () => {
  for (const c of allCharts) {
    assert.match(c.mobile, /role="img" aria-labelledby="t( d)?"/, `${c.name}: accessible`);
    assert.equal(titleOf(c.mobile), titleOf(c.desktop), `${c.name}: same title`);
    assert.equal(descOf(c.mobile), descOf(c.desktop), `${c.name}: same desc`);
    const text = descOf(c.mobile) ?? titleOf(c.mobile);
    // The model-index titles print raw numbers (26.8) where the bars show 26.80.
    const numbers = new Set(text.match(/\d+(?:\.\d+)?/g).map(Number));
    for (const value of boldValues(c.mobile)) {
      assert.ok(text.includes(value) || numbers.has(Number(value)), `${c.name}: phone variant shows ${value}, which its description lacks`);
    }
  }
});

test("phone variants keep text inside the frame", () => {
  for (const c of allCharts) {
    for (const [, attrs, body] of c.mobile.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const x = attrs.match(/\bx="([\d.-]+)"/)[1];
      const anchor = attrs.match(/text-anchor="(\w+)"/)?.[1];
      const size = attrs.match(/font-size="(\d+)"/)[1];
      const w = body.length * Number(size) * 0.56;
      const left = anchor === "end" ? Number(x) - w : anchor === "middle" ? Number(x) - w / 2 : Number(x);
      assert.ok(left >= 0 && left + w <= MOBILE_W + 4, `${c.name}: "${body}" runs outside the ${MOBILE_W}-wide frame`);
    }
  }
});

test("posts swap in the phone variant below 640 px, keeping the image and its link", () => {
  const img = { type: "element", tagName: "img", properties: { src: "/images/blog/ai/qwen4-shuri-memory-2026-12-09.svg", alt: "Memory" }, children: [] };
  const plain = { type: "element", tagName: "img", properties: { src: "/images/blog/ai/qwen4-35b-a3b-on-shuri.png", alt: "Cover" }, children: [] };
  const link = { type: "element", tagName: "a", properties: { href: img.properties.src }, children: [img] };
  const tree = { type: "root", children: [{ type: "element", tagName: "p", properties: {}, children: [link, plain] }] };
  rehypeResponsiveCharts()(tree);
  const picture = link.children[0];
  assert.equal(picture.tagName, "picture");
  assert.deepEqual(picture.children[0].properties, { media: MOBILE_CHART_MEDIA, srcSet: "/images/blog/ai/qwen4-shuri-memory-2026-12-09.mobile.svg", type: "image/svg+xml" });
  assert.equal(picture.children[1], img, "the original <img> stays, with its alt text");
  assert.equal(tree.children[0].children[1], plain, "images without a phone variant are untouched");
  rehypeResponsiveCharts()(tree);
  assert.equal(link.children[0], picture, "running twice does not nest pictures");
});
