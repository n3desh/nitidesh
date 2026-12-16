import { getCollection, type CollectionEntry } from "astro:content";
import type { SeriesId } from "./site";

export type Post = CollectionEntry<"posts">;

/** Join a site-relative path onto the configured base, e.g. url("writing/") -> "/nitidesh/writing/". */
export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return `${base}/${clean}`;
}

export async function getPosts(series?: SeriesId): Promise<Post[]> {
  const all = await getCollection("posts", (p) => !p.data.draft && (!series || p.data.series === series));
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
