// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Where the site is served. Defaults to GitHub Pages project URL.
// For a custom domain (e.g. nitidesh.com) set SITE_URL=https://nitidesh.com and BASE_PATH=/
const site = process.env.SITE_URL || "https://ndeshmukh-coder.github.io";
const base = process.env.BASE_PATH || "/nitidesh";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: "github-light" },
  },
});
