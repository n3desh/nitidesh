import raw from "./linkedin.json";

export interface LinkedInPost {
  source: string;
  kind: "original" | "comment";
  status: "ok" | "link";
  urn: string | null;
  url: string;
  embed: string | null;
  date: string | null;
  author: string | null;
  text: string;
  image: string | null;
  articleTitle: string | null;
  articleUrl: string | null;
  reactions?: number;
  comments?: number;
}

const OWNER = "Nitin T. Deshmukh";

/** Posts that have something to show (text, an article or an image), newest first. */
export function getLinkedInPosts(): LinkedInPost[] {
  return (raw as LinkedInPost[])
    .filter((p) => p.status === "ok" && p.date)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

/** Nitin's own posts with the most reactions. */
export function getTopLinkedInPosts(n: number): LinkedInPost[] {
  return getLinkedInPosts()
    .filter((p) => !isReshare(p))
    .sort((a, b) => (b.reactions ?? 0) - (a.reactions ?? 0))
    .slice(0, n);
}

export function isReshare(p: LinkedInPost): boolean {
  return !!p.author && p.author !== OWNER;
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain post text to safe HTML: paragraphs, line breaks, links and hashtags. */
export function postHtml(text: string): string {
  // LinkedIn "bold" and "italic" letters are Unicode look-alikes; NFKC turns them back into
  // normal letters so they read well and screen readers can pronounce them.
  const clean = text.normalize("NFKC");
  return clean
    .split(/\n{2,}/)
    .map((para) => {
      const html = escape(para)
        .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, '<a href="$1" target="_blank" rel="noopener nofollow">$1</a>')
        .replace(/(^|\s)#([\p{L}\p{N}_]+)/gu, '$1<a href="https://www.linkedin.com/feed/hashtag/?keywords=$2" target="_blank" rel="noopener">#$2</a>')
        .replace(/\n/g, "<br>");
      return `<p>${html}</p>`;
    })
    .join("");
}

export function postDate(p: LinkedInPost): string {
  return p.date ? new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
}
