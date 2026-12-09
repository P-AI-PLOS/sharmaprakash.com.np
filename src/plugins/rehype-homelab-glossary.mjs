// Build-time auto-linking of homelab names to /homelab/glossary/.
//
// Wraps the first occurrence per post of each glossary entry in
// <a href="/homelab/glossary/#id" class="glossary-term">. The link works
// without JavaScript; GlossaryHints.astro adds the hover card.
//
// Rules:
// - Aliases match case-sensitively, as whole words. A hyphen joins words, so
//   `pg-b` does not match inside `campsite-pg-b`.
// - Inline `code` counts only when its whole text is an alias; the link then
//   wraps the code element.
// - Nothing inside links, headings, code blocks, buttons, scripts, styles,
//   SVG or an element with the class `no-glossary` is linked or counted.
//   Attributes such as image alt text are never touched.
// - Entries marked `optIn` link only when the post lists their id in the
//   `homelabTerms` frontmatter field.
//
// The number of links made is written to frontmatter as
// `homelabGlossaryLinks`, so the post layout knows to load the hover card.
import { homelabGlossary } from "../data/homelab-glossary.mjs";

export const HOMELAB_GLOSSARY_PATH = "/homelab/glossary/";

const SKIP_TAGS = new Set([
  "a", "h1", "h2", "h3", "h4", "h5", "h6", "pre", "script", "style", "svg",
  "button", "textarea", "select", "option", "template", "title",
]);

const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function classList(node) {
  const value = node.properties?.className;
  if (Array.isArray(value)) return value.map(String);
  return typeof value === "string" ? value.split(/\s+/) : [];
}

function textOf(node) {
  if (node.type === "text") return node.value;
  if (!node.children) return "";
  return node.children.map(textOf).join("");
}

function linkTo(id, base, children) {
  return {
    type: "element",
    tagName: "a",
    properties: { href: `${base}#${id}`, className: ["glossary-term"] },
    children,
  };
}

/** Select the entries a post may link, honouring opt-in names. */
export function activeEntries(entries, optedIn = []) {
  const allowed = new Set(optedIn);
  return entries.filter(entry => !entry.optIn || allowed.has(entry.id));
}

/**
 * Link the first occurrence of each entry in a hast tree, in document order.
 * Returns the number of links added.
 */
export function linkHomelabTerms(tree, entries, base = HOMELAB_GLOSSARY_PATH) {
  // alias -> entry, for entries not yet linked in this tree.
  const pending = new Map();
  for (const entry of entries) for (const alias of entry.aliases) pending.set(alias, entry);
  let count = 0;
  let pattern;
  const rebuild = () => {
    const aliases = [...pending.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp);
    pattern = aliases.length ? new RegExp(`(?<![\\w-])(?:${aliases.join("|")})(?![\\w]|-\\w)`) : undefined;
  };
  const consume = entry => {
    for (const [alias, owner] of pending) if (owner === entry) pending.delete(alias);
    count += 1;
    rebuild();
  };
  rebuild();

  const splitText = value => {
    const out = [];
    let rest = value;
    while (pattern && rest) {
      const match = pattern.exec(rest);
      if (!match) break;
      const entry = pending.get(match[0]);
      if (match.index > 0) out.push({ type: "text", value: rest.slice(0, match.index) });
      out.push(linkTo(entry.id, base, [{ type: "text", value: match[0] }]));
      rest = rest.slice(match.index + match[0].length);
      consume(entry);
    }
    if (!out.length) return undefined;
    if (rest) out.push({ type: "text", value: rest });
    return out;
  };

  const walk = node => {
    if (!node.children) return;
    for (let i = 0; i < node.children.length && pattern; i += 1) {
      const child = node.children[i];
      if (child.type === "text") {
        const parts = splitText(child.value);
        if (parts) {
          node.children.splice(i, 1, ...parts);
          i += parts.length - 1;
        }
        continue;
      }
      if (child.type !== "element" && child.type !== "root") continue;
      if (child.type === "element") {
        if (SKIP_TAGS.has(child.tagName) || classList(child).includes("no-glossary")) continue;
        if (child.tagName === "code") {
          const entry = pending.get(textOf(child));
          if (entry) {
            node.children[i] = linkTo(entry.id, base, [child]);
            consume(entry);
          }
          continue;
        }
      }
      walk(child);
    }
  };
  walk(tree);
  return count;
}

/** Rehype plugin. Options: `entries` (default: the homelab glossary), `base`. */
export default function rehypeHomelabGlossary(options = {}) {
  const entries = options.entries ?? homelabGlossary;
  const base = options.base ?? HOMELAB_GLOSSARY_PATH;
  return (tree, file) => {
    const astro = (file.data.astro ??= {});
    const frontmatter = (astro.frontmatter ??= {});
    const optedIn = Array.isArray(frontmatter.homelabTerms) ? frontmatter.homelabTerms : [];
    frontmatter.homelabGlossaryLinks = linkHomelabTerms(tree, activeEntries(entries, optedIn), base);
  };
}
