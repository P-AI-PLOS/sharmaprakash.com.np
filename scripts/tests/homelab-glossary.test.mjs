import assert from "node:assert/strict";
import test from "node:test";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import rehypeHomelabGlossary, { activeEntries, linkHomelabTerms } from "../../src/plugins/rehype-homelab-glossary.mjs";
import { homelabGlossary, homelabKinds } from "../../src/data/homelab-glossary.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

// Minimal hast builders.
const text = value => ({ type: "text", value });
const h = (tagName, children = [], properties = {}) => ({
  type: "element",
  tagName,
  properties,
  children: children.map(c => (typeof c === "string" ? text(c) : c)),
});
const root_ = children => ({ type: "root", children });

const entries = [
  { id: "shuri", term: "Shuri", aliases: ["Shuri", "shuri"] },
  { id: "pg-b", term: "pg-b", aliases: ["pg-b"] },
  { id: "friday", term: "Friday", aliases: ["Friday"], optIn: true },
];

const links = tree => {
  const found = [];
  const walk = node => {
    if (node.type === "element" && node.tagName === "a" && node.properties.className?.includes("glossary-term")) found.push(node);
    node.children?.forEach(walk);
  };
  walk(tree);
  return found;
};

const run = (tree, optedIn = []) => {
  const file = { data: { astro: { frontmatter: { homelabTerms: optedIn } } } };
  rehypeHomelabGlossary({ entries })(tree, file);
  return file.data.astro.frontmatter.homelabGlossaryLinks;
};

test("links only the first occurrence of a term in a post", () => {
  const tree = root_([h("p", ["Shuri runs inference. Shuri also games."]), h("p", ["Later, Shuri again."])]);
  assert.equal(run(tree), 1);
  const [link] = links(tree);
  assert.equal(link.properties.href, "/homelab/glossary/#shuri");
  assert.deepEqual(tree.children[0].children.map(c => c.type === "text" ? c.value : c.tagName), ["a", " runs inference. Shuri also games."]);
  assert.equal(tree.children[1].children.length, 1, "later paragraphs are untouched");
});

test("a code alias and a prose alias share one first occurrence", () => {
  const tree = root_([h("p", [h("code", ["shuri"]), " is a host."]), h("p", ["Shuri is fast."])]);
  assert.equal(run(tree), 1);
  const [link] = links(tree);
  assert.equal(link.children[0].tagName, "code", "the link wraps the inline code element");
});

test("matches whole words, case-sensitively, with hyphens joining words", () => {
  const tree = root_([h("p", ["Shurikens, SHURI, campsite-pg-b, pg-bx and Shuri-like are not names."])]);
  assert.equal(run(tree), 0);
  const ok = root_([h("p", ["Shuri's GPU and pg-b."])]);
  assert.equal(run(ok), 2);
});

test("inline code links only when its whole text is an alias", () => {
  const tree = root_([h("p", [h("code", ["shuri-qwen38.service"]), " and ", h("code", ["ssh shuri"])])]);
  assert.equal(run(tree), 0);
});

test("skips links, headings, code blocks and opted-out elements", () => {
  const tree = root_([
    h("h2", ["Shuri at a glance"]),
    h("p", [h("a", ["Shuri"], { href: "/elsewhere/" })]),
    h("pre", [h("code", ["shuri"])]),
    h("div", ["Shuri"], { className: ["no-glossary"] }),
    h("p", [h("img", [], { alt: "Shuri on a desk", src: "/x.png" })]),
    h("p", ["Finally, Shuri."]),
  ]);
  assert.equal(run(tree), 1);
  const [link] = links(tree);
  assert.equal(link, tree.children[5].children[1], "the first linkable occurrence is the last paragraph");
  assert.equal(tree.children[0].children[0].value, "Shuri at a glance");
  assert.equal(tree.children[4].children[0].properties.alt, "Shuri on a desk");
});

test("an ambiguous name links only in a post that opts in", () => {
  assert.equal(run(root_([h("p", ["See you on Friday."])])), 0);
  assert.equal(run(root_([h("p", ["Cosmo and Friday run on the NAS."])]), ["friday"]), 1);
  assert.deepEqual(activeEntries(entries, []).map(e => e.id), ["shuri", "pg-b"]);
});

test("counts links and handles several terms in one text node", () => {
  const tree = root_([h("p", ["pg-b and Shuri, then Shuri and pg-b."])]);
  assert.equal(linkHomelabTerms(tree, entries), 2);
  assert.deepEqual(links(tree).map(a => a.properties.href), ["/homelab/glossary/#pg-b", "/homelab/glossary/#shuri"]);
});

test("glossary entries are well formed and carry no private detail", () => {
  assert.equal(new Set(homelabGlossary.map(e => e.id)).size, homelabGlossary.length);
  const aliases = homelabGlossary.flatMap(e => e.aliases);
  assert.equal(new Set(aliases).size, aliases.length, "an alias belongs to one entry");
  for (const entry of homelabGlossary) {
    assert.match(entry.id, /^[a-z0-9-]+$/);
    assert.ok(homelabKinds[entry.kind], `${entry.id} has a known kind`);
    assert.ok(entry.summary && entry.specs.length && entry.sources.length, entry.id);
    const facts = JSON.stringify(entry);
    assert.doesNotMatch(facts, /\b\d{1,3}(\.\d{1,3}){3}\b/, `${entry.id} has no IP address`);
    assert.doesNotMatch(facts, /\.home\b|@/, `${entry.id} has no domain or account`);
    for (const source of entry.sources) {
      const post = readFileSync(resolve(root, `src/content/posts/${source}.md`), "utf8");
      assert.ok(entry.aliases.some(alias => post.includes(alias)), `${entry.id} is named in ${source}`);
    }
  }
  for (const name of ["Hermes", "Vision", "Strata", "Forgejo"]) {
    assert.ok(!aliases.includes(name), `${name} is a product, not a homelab term`);
  }
});

test("posts opt in only to known ambiguous names", () => {
  const optIn = new Set(homelabGlossary.filter(e => e.optIn).map(e => e.id));
  assert.deepEqual([...optIn].sort(), ["cosmo", "friday", "titan"]);
  const dir = resolve(root, "src/content/posts");
  for (const name of readdirSync(dir)) {
    const { data } = matter(readFileSync(resolve(dir, name), "utf8"));
    for (const id of data.homelabTerms ?? []) assert.ok(optIn.has(id), `${name}: ${id} is an opt-in term`);
  }
});
