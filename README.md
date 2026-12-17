# NitiDesh

Personal website of Nitin Deshmukh: a blog on management (Ni3), curiosity, Maharashtra's entrepreneurs and Marathi culture, plus the Mokshapat game.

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
| Home, About, Mokshapat pages | `src/pages/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Social preview image | `public/og-default.png` (regenerate with `node scripts/make-og.mjs`) |

Every post gets share buttons (LinkedIn, WhatsApp, X, email, copy link, and the native share sheet on phones), Open Graph tags for rich link previews, and an entry in the RSS feed (`/rss.xml`) and sitemap.

## Custom domain (nitidesh.com)

The site is served at `https://n3desh.github.io/nitidesh/` by default. To move it to `nitidesh.com`:

1. In the repository, go to Settings > Secrets and variables > Actions > Variables, and add `SITE_URL` = `https://nitidesh.com` and `BASE_PATH` = `/`.
2. In Settings > Pages, set the custom domain to `nitidesh.com` (or `www.nitidesh.com`).
3. At your DNS provider, point the domain to GitHub Pages as described in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), replacing the current Google Sites records.
4. Re-run the deploy workflow.

## LinkedIn posts

The LinkedIn page (`/linkedin/`) and the home page's "From LinkedIn" section show the posts listed in `src/data/linkedin-posts.txt`.

To add a post: on LinkedIn, open the post's menu, choose "Copy link to post", paste the link as a new line in `src/data/linkedin-posts.txt`, then commit and push (editing the file on github.com works too). The deploy fetches the post's text, date and image from LinkedIn's public embed page and the site updates in about a minute.

- Add ` | comment` after a link when the post mainly comments on someone else's post or an article.
- Remove a line to hide a post.
- Run `npm run linkedin` locally to fetch new posts into `src/data/linkedin.json` and `public/linkedin/` (commit both to keep them permanently). `npm run linkedin -- --force` refetches everything.

Like and comment counts are refreshed every Monday by a scheduled deploy (or run `npm run linkedin:stats`). The home page shows the four most-liked posts; the LinkedIn page can sort by newest or most liked.

LinkedIn does not serve embed pages for some very old posts (2016 to 2017), so those stay in the list but are not shown.
