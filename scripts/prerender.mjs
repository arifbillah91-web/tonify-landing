// After `vite build`, render each route to static HTML so crawlers that
// don't run JavaScript (Bing, LinkedIn, WhatsApp) see real content and
// unique titles/descriptions per page.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const { render, NOT_FOUND_META, PAGE_META, ROUTES, SITE_URL, lastModified, articleMeta } = await import(
  pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, "s");
  if (!re.test(html)) throw new Error(`meta ${attr}=${key} not found in index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

for (const route of ROUTES) {
  const { title, description } = PAGE_META[route];
  const url = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${esc(description)}$2`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  const article = articleMeta(route);
  if (article) {
    html = setMeta(html, "property", "og:type", "article");
    html = html.replace(
      /(<meta property="og:type" content="article" \/>)/,
      `$1\n    <meta property="article:published_time" content="${article.published}" />\n    <meta property="article:modified_time" content="${article.modified}" />`,
    );
    if (!html.includes("article:published_time")) throw new Error(`article meta not set for ${route}`);
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);
  if (!html.includes(`<title>${esc(title)}</title>`)) throw new Error(`title not set for ${route}`);

  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered ${route} -> dist/${file}`);
}

{
  const { title, description } = NOT_FOUND_META;
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${esc(description)}$2`);
  html = html.replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />');
  html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "");
  html = html.replace('<div id="root"></div>', `<div id="root">${render("/404")}</div>`);
  if (!html.includes('content="noindex"')) throw new Error("404 noindex not set");
  fs.writeFileSync(path.join(dist, "404.html"), html);
  console.log("prerendered 404 -> dist/404.html");
}

// Sitemap: generated from the same route list, so new blog posts are included automatically.
{
  // lastmod = when the page's content last changed, not the build date.
  const urls = ROUTES.map((r) => {
    const loc = r === "/" ? `${SITE_URL}/` : `${SITE_URL}${r}`;
    return `  <url><loc>${loc}</loc><lastmod>${lastModified(r)}</lastmod></url>`;
  }).join("\n");
  fs.writeFileSync(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(`sitemap.xml: ${ROUTES.length} URLs`);
}

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
