# NitiDesh

Personal website of Nitin Deshmukh: writing on management (Ni3), curiosity, Maharashtra's entrepreneurs and Marathi culture, plus the Mokshapatam game.

Built with [Astro](https://astro.build) as a fully static site and deployed to GitHub Pages on every push to `main`.

## Run locally

```sh
nvm use          # Node 24
npm install
npm run dev      # http://localhost:4321/nitidesh/
npm run build    # outputs dist/
npm run check    # type and template checks
```

## Write a new post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL (`/posts/<file-name>/`).

```md
---
title: "Your title"
date: "2026-12-20"
series: "ni3"          # ni3 | curiosity | udyojak | marathi
lang: "en"             # en | mr
summary: "One or two lines shown in lists and when the post is shared."
cover: "../../assets/posts/your-image.jpg"   # optional
coverAlt: "What the image shows"             # optional
tags: ["leadership"]   # optional
author: "Guest name"   # optional, defaults to Nitin Deshmukh
draft: false           # optional, true hides the post
---

Your post in Markdown. Images go in src/assets/posts/ and are referenced like
![Alt text](../../assets/posts/your-image.jpg)
```

Commit and push: the site rebuilds and deploys automatically in about a minute.

## Where things live

| What | Where |
| --- | --- |
| Posts | `src/content/posts/*.md` |
| Series names and blurbs, social links, game links | `src/data/site.ts` |
| Home, About, Mokshapatam pages | `src/pages/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Social preview image | `public/og-default.png` (regenerate with `node scripts/make-og.mjs`) |

Every post gets share buttons (LinkedIn, WhatsApp, X, email, copy link, and the native share sheet on phones), Open Graph tags for rich link previews, and an entry in the RSS feed (`/rss.xml`) and sitemap.

## Custom domain (nitidesh.com)

The site is served at `https://ndeshmukh-coder.github.io/nitidesh/` by default. To move it to `nitidesh.com`:

1. In the repository, go to Settings > Secrets and variables > Actions > Variables, and add `SITE_URL` = `https://nitidesh.com` and `BASE_PATH` = `/`.
2. In Settings > Pages, set the custom domain to `nitidesh.com` (or `www.nitidesh.com`).
3. At your DNS provider, point the domain to GitHub Pages as described in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), replacing the current Google Sites records.
4. Re-run the deploy workflow.
