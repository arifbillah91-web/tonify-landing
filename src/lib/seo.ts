// Per-page SEO metadata. Used at build time (prerender) and in the browser.
import { POSTS } from "./blog";
export const SITE_URL = "https://www.tonifyai.com";

export type PageMeta = { title: string; description: string };

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "AI Content Repurposing Tool for Marketing Agencies | Tonify",
    description:
      "Turn client calls and interviews into LinkedIn posts, reel scripts and newsletters in each client's voice. 14-day free trial for agencies, no card.",
  },
  "/contact": {
    title: "Contact Tonify | Free Trial or Free Sample for Agencies",
    description:
      "Message Tonify on WhatsApp or email, ask for a demo, start a free trial or get a free sample made from one client recording.",
  },
  "/privacy": {
    title: "Privacy Policy | Tonify AI Content Repurposing for Agencies",
    description:
      "How Tonify collects, uses and protects account details and client recordings, what is deleted after processing, and how to ask us to delete your data.",
  },
  "/terms": {
    title: "Terms of Use | Tonify AI Content Repurposing for Agencies",
    description:
      "Terms for using Tonify: the free trial, free samples, who owns the content, pricing agreed in writing, and reviewing AI drafts before publishing.",
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found | Tonify",
  description: "This page doesn't exist. Visit the Tonify homepage or message us on WhatsApp for a free AI content sample for your agency.",
};

PAGE_META["/blog"] = {
  title: "Blog | Tonify — Content Playbooks for Marketing Agencies",
  description:
    "Practical guides for agencies writing content for clients: voice profiles, turning client calls into posts, and keeping each client's voice.",
};
for (const post of POSTS) {
  PAGE_META[`/blog/${post.slug}`] = { title: `${post.seoTitle} | Tonify`, description: post.description };
}

export const ROUTES = Object.keys(PAGE_META);

// Sitemap <lastmod>: the date a page's content last really changed.
// Update the date here when you change a page's text. Articles use their own
// `updated` (or `date`) header, so new posts need nothing here.
const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-30",
  "/contact": "2026-12-30",
  "/privacy": "2026-12-30",
  "/terms": "2026-12-30",
};

export function lastModified(route: string): string {
  const post = POSTS.find((p) => `/blog/${p.slug}` === route);
  if (post) return post.updated;
  if (route === "/blog") return POSTS.reduce((max, p) => (p.updated > max ? p.updated : max), "2026-12-23");
  const d = PAGE_UPDATED[route];
  if (!d) throw new Error(`No lastmod date for ${route}: add it to PAGE_UPDATED in src/lib/seo.ts`);
  return d;
}

// Articles get og:type "article" and a published date for link previews and search engines.
export function articleMeta(route: string): { published: string; modified: string } | null {
  const post = POSTS.find((p) => `/blog/${p.slug}` === route);
  return post ? { published: post.date, modified: post.updated } : null;
}

export function normalizePath(pathname: string): string {
  const p = pathname.replace(/\.html$/, "").replace(/\/+$/, "");
  return p === "" ? "/" : p;
}
