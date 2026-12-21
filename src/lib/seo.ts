// Per-page SEO metadata. Used at build time (prerender) and in the browser.
export const SITE_URL = "https://www.tonifyai.com";

export type PageMeta = { title: string; description: string };

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "AI Content Repurposing Tool for Marketing Agencies | Tonify",
    description:
      "Turn client podcasts, calls and interviews into LinkedIn posts, Instagram scripts and newsletters in each client's brand voice. Built for marketing agencies. Urdu and English.",
  },
  "/contact": {
    title: "Contact Tonify | Get a Free AI Content Sample for Your Agency",
    description:
      "Message Tonify on WhatsApp or Instagram. Send one client recording and get a free LinkedIn post, Instagram script and newsletter written in your client's voice.",
  },
  "/privacy": {
    title: "Privacy Policy | Tonify AI Content Repurposing for Agencies",
    description:
      "How Tonify collects, uses and protects the contact details and client recordings that agencies share with us, and how to ask us to delete your data.",
  },
  "/terms": {
    title: "Terms of Use | Tonify AI Content Repurposing for Agencies",
    description:
      "Terms for using Tonify during early access: free samples, who owns the content we create, pricing agreed in writing, and reviewing AI drafts before publishing.",
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found | Tonify",
  description: "This page doesn't exist. Visit the Tonify homepage or message us on WhatsApp for a free AI content sample for your agency.",
};

export const ROUTES = Object.keys(PAGE_META);

export function normalizePath(pathname: string): string {
  const p = pathname.replace(/\.html$/, "").replace(/\/+$/, "");
  return p === "" ? "/" : p;
}
