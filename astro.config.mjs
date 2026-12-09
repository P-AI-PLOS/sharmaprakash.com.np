import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import { rehypeGithubAlerts } from "rehype-github-alerts";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";
import { podcastFeeds } from "./src/integrations/podcast-feeds.ts";
import rehypeHomelabGlossary from "./src/plugins/rehype-homelab-glossary.mjs";
import rehypeResponsiveCharts from "./src/plugins/rehype-responsive-charts.mjs";

const site = (process.env.WEBSITE_URL?.trim()) || "https://www.sharmaprakash.com.np/";

/** @type {import("rehype-pretty-code").Options} */
const prettyCodeOptions = {
  theme: "one-dark-pro",
  keepBackground: false,
  defaultLang: "plaintext",
  grid: true,
};

export default defineConfig({
  site,
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    mdx({
      syntaxHighlight: false,
    }),
    sitemap(),
    podcastFeeds(),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [rehypeGithubAlerts, rehypeHomelabGlossary, rehypeResponsiveCharts, [rehypePrettyCode, prettyCodeOptions]],
    }),
  },
  redirects: {
    "/technical-notes/ai-music-recommendations-from-listenbrainz/": "/audio/my-music-after-spotify/",
    "/technical-notes/spindle-listening-stats-navidrome/": "/technical-notes/scrobbling-everything-to-listenbrainz/#seeing-it-spindle-stats-and-a-yearly-recap",
    "/technical-notes/scaling-audiomuse-album-analysis/": "/technical-notes/audiomuse-ai-sonic-recommendations/#analysing-the-whole-library",
    "/technical-notes/sony-walkman-vs-modded-ipod-video-scorecard/": "/technical-notes/pairing-iems-ipod-vs-sony-walkman/",
    "/javascript/ie-alternative-to-inludes/": "/javascript/ie-alternative-to-includes/",
    "/technical-notes/ai-podcast-index-project-overview/": "/technical-notes/clipdex-project-overview/",
    "/technical-notes/react-frontend-for-podcast-index/": "/technical-notes/clipdex-react-frontend/",
    "/series/ai-podcast-index/": "/series/clipdex/",
    "/blog/statusline-the-five-second-feedback-loop/": "/ai/statusline-the-five-second-feedback-loop/",
    "/blog/statusline-v2-three-rows-live-project-hud/": "/ai/statusline-v2-three-rows-live-project-hud/",
  },
});
