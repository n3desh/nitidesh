import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE, SERIES } from "../data/site";
import { getPosts, postUrl } from "../data/utils";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name}: ${SITE.author}`,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: postUrl(p),
      categories: [SERIES[p.data.series].short, ...p.data.tags],
    })),
    customData: "<language>en-gb</language>",
  });
}
