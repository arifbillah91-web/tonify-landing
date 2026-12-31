// Blog posts live as Markdown files in src/content/blog/*.md
// Each file starts with a small header between --- lines:
//   title, description, date (YYYY-MM-DD), keywords, readTime
//   optional: seoTitle (shorter title for Google, under ~52 characters; the page heading keeps `title`)
//   optional: updated (YYYY-MM-DD, when the article was last changed; used in the sitemap)
import { marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  updated: string;
  description: string;
  date: string;
  keywords: string;
  readTime: string;
  html: string;
};

const files = import.meta.glob("../content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function parse(path: string, raw: string): Post {
  const slug = path.split("/").pop()!.replace(/\.md$/, "");
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) throw new Error(`Blog post ${slug} is missing its --- header`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  for (const key of ["title", "description", "date"]) {
    if (!meta[key]) throw new Error(`Blog post ${slug} is missing "${key}"`);
  }
  return {
    slug,
    title: meta.title,
    seoTitle: meta.seoTitle || meta.title,
    updated: meta.updated || meta.date,
    description: meta.description,
    date: meta.date,
    keywords: meta.keywords ?? "",
    readTime: meta.readTime ?? "",
    html: marked.parse(match[2], { async: false }) as string,
  };
}

export const POSTS: Post[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
