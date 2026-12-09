// Build-time phone variants for chart SVGs.
//
// A Markdown image `![alt](/images/x.svg)` whose sibling `public/images/x.mobile.svg`
// exists becomes
//
//   <picture>
//     <source media="(max-width: 640px)" srcset="/images/x.mobile.svg" type="image/svg+xml">
//     <img src="/images/x.svg" alt="…">
//   </picture>
//
// so phones get the narrow layout with larger type, and everything else keeps
// the wide chart. The <img> (and any link around it, which still points at the
// wide file) is untouched, so alt text, ImageZoom and "open full size" keep
// working. 640 px is the site's small-screen breakpoint (design.md §2.2).
//
// The variants are drawn by scripts/images/render-benchmark-visuals.mjs and
// render-model-index-chart.mjs; any other SVG gains a phone variant just by
// adding the `.mobile.svg` file beside it.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const MOBILE_CHART_MEDIA = "(max-width: 640px)";

const publicDir = fileURLToPath(new URL("../../public", import.meta.url));

export const mobileVariantOf = (src) =>
  typeof src === "string" && src.startsWith("/") && src.endsWith(".svg") && !src.endsWith(".mobile.svg")
    ? src.replace(/\.svg$/, ".mobile.svg")
    : null;

function visit(node, parent, fn) {
  fn(node, parent);
  if (node.children) for (const child of [...node.children]) visit(child, node, fn);
}

export default function rehypeResponsiveCharts({ root = publicDir } = {}) {
  return (tree) => {
    visit(tree, null, (node, parent) => {
      if (node.type !== "element" || node.tagName !== "img" || !parent) return;
      if (parent.type === "element" && parent.tagName === "picture") return;
      const mobile = mobileVariantOf(node.properties?.src);
      if (!mobile || !existsSync(join(root, mobile))) return;
      const picture = {
        type: "element",
        tagName: "picture",
        properties: {},
        children: [
          { type: "element", tagName: "source", properties: { media: MOBILE_CHART_MEDIA, srcSet: mobile, type: "image/svg+xml" }, children: [] },
          node,
        ],
      };
      parent.children[parent.children.indexOf(node)] = picture;
    });
  };
}
