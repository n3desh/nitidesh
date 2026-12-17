// Fetches the LinkedIn posts listed in src/data/linkedin-posts.txt and saves their text,
// date, author and image to src/data/linkedin.json and public/linkedin/.
// Uses LinkedIn's public embed page for each post (the same page its "Embed this post" option serves).
// Only posts not already in linkedin.json are fetched. Pass --force to refetch everything,
// or --stats to refresh only reaction and comment counts of posts already fetched.
// Never fails the build: posts that cannot be fetched are kept as plain link cards.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import * as cheerio from "cheerio";
import sharp from "sharp";

const LIST = "src/data/linkedin-posts.txt";
const OUT = "src/data/linkedin.json";
const IMG_DIR = "public/linkedin";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const force = process.argv.includes("--force");
const statsOnly = process.argv.includes("--stats");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const timeout = () => AbortSignal.timeout(20000);

const sources = readFileSync(LIST, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => {
    const [url, flag] = l.split("|").map((s) => s.trim());
    return { url, kind: flag === "comment" ? "comment" : "original" };
  });

/** @type {any[]} */
const existing = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : [];
const bySource = new Map(existing.map((p) => [p.source, p]));
mkdirSync(IMG_DIR, { recursive: true });

function parseUrn(u) {
  const m = u.match(/urn:li:(activity|share|ugcPost):(\d+)/) || u.match(/[-_](activity|share|ugcPost)-(\d{15,})-/);
  return m ? { type: m[1], id: m[2] } : null;
}

async function resolve(url) {
  let urn = parseUrn(url);
  if (urn) return urn;
  const res = await fetch(url, { redirect: "manual", headers: { "user-agent": UA }, signal: timeout() });
  const loc = res.headers.get("location") ?? "";
  urn = parseUrn(loc);
  if (!urn) throw new Error(`could not find post id behind ${url}`);
  return urn;
}

const dateFromId = (id) => new Date(Number(BigInt(id) >> 22n)).toISOString();

function extract(html) {
  const $ = cheerio.load(html);
  const box = $('[data-test-id="main-feed-activity-embed-card__commentary"]').first();
  box.find("br").replaceWith("\n");
  const text = box.text().replace(/ /g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const author = $('a[data-tracking-control-name="public_post_embed_feed-actor-name"]').first().text().replace(/\s+/g, " ").trim() || null;
  const imgs = $("img")
    .map((_, e) => $(e).attr("data-delayed-url") || $(e).attr("src") || "")
    .get()
    .filter((s) => /media\.licdn\.com\/dms\/image/.test(s) && !/profile-displayphoto|company-logo/.test(s));
  const art = $('[data-test-id="article-content"]').first();
  const articleTitle = $('[data-test-id="article-content__title"]').first().text().replace(/\s+/g, " ").trim() || null;
  const href = art.closest("a").attr("href") || art.find("a").attr("href") || null;
  const articleUrl = href ? href.replace(/\?trk=.*$/, "") : null;
  const num = (sel) => Number(($(sel).first().text().match(/[\d,.]+/) ?? ["0"])[0].replace(/[,.]/g, "")) || 0;
  const reactions = num('[data-test-id="social-actions__reaction-count"]');
  const comments = num('[data-test-id="social-actions__comments"]');
  return { text, author, image: imgs[0] ?? null, articleTitle, articleUrl, reactions, comments };
}

async function saveImage(src, id) {
  const res = await fetch(src, { headers: { "user-agent": UA }, signal: timeout() });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  const file = `${IMG_DIR}/${id}.jpg`;
  await sharp(buf).resize({ width: 720, withoutEnlargement: true }).jpeg({ quality: 74, mozjpeg: true }).toFile(file);
  return `linkedin/${id}.jpg`;
}

let fetched = 0, failed = 0;
const out = [];
for (const s of sources) {
  const prev = bySource.get(s.url);
  if (prev && statsOnly && prev.status === "ok" && prev.embed) {
    try {
      const res = await fetch(prev.embed, { headers: { "user-agent": UA, "accept-language": "en-GB,en;q=0.9" }, signal: timeout() });
      if (!res.ok) throw new Error(`embed returned ${res.status}`);
      const { reactions, comments } = extract(await res.text());
      out.push({ ...prev, kind: s.kind, reactions, comments });
      fetched++;
      console.log(`stats ${String(reactions).padStart(4)} reactions  ${prev.text.slice(0, 50).replace(/\n/g, " ")}`);
    } catch (e) {
      failed++;
      out.push({ ...prev, kind: s.kind });
      console.warn(`skip ${s.url}: ${e.message}`);
    }
    await sleep(400);
    continue;
  }
  if (prev && (!force || statsOnly) && (prev.status === "ok" || statsOnly)) {
    out.push({ ...prev, kind: s.kind });
    continue;
  }
  const entry = { source: s.url, kind: s.kind, status: "link", urn: null, url: s.url, embed: null, date: null, author: null, text: "", image: null, articleTitle: null, articleUrl: null, reactions: 0, comments: 0 };
  try {
    const { type, id } = await resolve(s.url);
    entry.urn = `urn:li:${type}:${id}`;
    entry.url = `https://www.linkedin.com/feed/update/${entry.urn}/`;
    entry.embed = `https://www.linkedin.com/embed/feed/update/${entry.urn}`;
    entry.date = dateFromId(id);
    const res = await fetch(entry.embed, { headers: { "user-agent": UA, "accept-language": "en-GB,en;q=0.9" }, signal: timeout() });
    if (!res.ok) throw new Error(`embed returned ${res.status}`);
    const data = extract(await res.text());
    Object.assign(entry, data, { image: null });
    if (data.image) entry.image = await saveImage(data.image, id).catch(() => null);
    entry.status = entry.text || entry.articleTitle || entry.image ? "ok" : "link";
    fetched++;
    console.log(`ok   ${entry.date.slice(0, 10)} ${entry.author ?? "?"}: ${entry.text.slice(0, 60).replace(/\n/g, " ")}`);
  } catch (e) {
    failed++;
    console.warn(`skip ${s.url}: ${e.message}`);
    if (prev) Object.assign(entry, prev, { kind: s.kind });
  }
  out.push(entry);
  await sleep(600);
}

out.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(`LinkedIn: ${out.length} posts (${fetched} fetched, ${failed} failed, ${out.length - fetched - failed} cached)`);
