import { getCollection, type CollectionEntry } from "astro:content";
import type { SeriesId } from "./site";

export type Post = CollectionEntry<"posts">;

/** Join a site-relative path onto the configured base, e.g. url("blog/") -> "/nitidesh/blog/". */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return `${base}/${clean}`;
}

/** Whether a post belongs to a series. "marathi" covers every Marathi post, including the Udyojak series. */
export function inSeries(p: Post, series: SeriesId): boolean {
  return series === "marathi" ? p.data.lang === "mr" : p.data.series === series;
}

export async function getPosts(series?: SeriesId): Promise<Post[]> {
  const all = await getCollection("posts", (p) => !p.data.draft && (!series || inSeries(p, series)));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postUrl(p: Post): string {
  return url(`posts/${p.id}/`);
}

export function formatDate(d: Date, lang: "en" | "mr" = "en"): string {
  return d.toLocaleDateString(lang === "mr" ? "mr-IN" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function readingMinutes(body = ""): number {
  const words = body.replace(/[#*_>!\[\]()`-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
