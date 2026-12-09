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
