// serdarsalim.com's own pages for what the app shows behind # routes: each published
// article at /notes/<slug>, the article list at /notes, plus /sitemap.xml and /llms.txt
// (vercel.json rewrites them here).
//
// Crawlers, AI agents and link previews (WhatsApp, LinkedIn) read the HTML without
// running the app, and every # route looks like the homepage to them. So each page here
// is this deploy's own index.html with that article's title, summary, cover image and
// full text filled in. Browsers then run the app on top, which opens the same article
// in Notes. The template ships in the same deploy as this function (vercel.json
// includeFiles), so its asset names always match.
//
// Articles come from the site's backend (Convex project mana-public), the same source
// the app reads. Source of the app and the template: Mana's dashboard/client (demo build).
const fs = require("node:fs");
const path = require("node:path");

const SITE = "https://serdarsalim.com";
const POSTS_API = "https://brave-finch-469.convex.site/api/posts";
const AUTHOR = { "@type": "Person", name: "Serdar Salim", url: `${SITE}/` };

let template = null;
function page() {
  if (template) return template;
  for (const p of [path.join(__dirname, "..", "public", "index.html"), path.join(process.cwd(), "public", "index.html")]) {
    try { return (template = fs.readFileSync(p, "utf8")); } catch { /* try the next */ }
  }
  throw new Error("index.html is missing from the function bundle");
}

// A warm instance reuses the list for a minute; the CDN in front caches pages for five.
let cached = { at: 0, posts: null };
async function posts() {
  if (cached.posts && Date.now() - cached.at < 60_000) return cached.posts;
  const res = await fetch(POSTS_API, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`articles: ${res.status}`);
  const list = (await res.json()).posts.filter((p) => p.published && p.post_type !== "about");
  cached = { at: Date.now(), posts: list };
  return list;
}

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const noteUrl = (slug) => `${SITE}/notes/${encodeURIComponent(slug)}`;
const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const plain = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const ldJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

function summary(p) {
  const s = (p.excerpt || plain(p.content)).trim();
  return s.length <= 200 ? s : `${s.slice(0, 200).replace(/\s+\S*$/, "")}…`;
}

// Mana sends sanitized HTML; this only guards the page against anything active slipping through.
function safe(html) {
  return String(html || "")
    .replace(/<(script|style|iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|meta|link|base)\b[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

/** The head between the template's <!-- seo --> markers, for one page. */
function head({ title, description, url, image, type, ld }) {
  const big = !!image;
  const img = image || `${SITE}/share-card.jpg`;
  return `<!-- seo -->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:site_name" content="Serdar Salim" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${esc(img)}" />
  <meta name="twitter:card" content="${big ? "summary_large_image" : "summary"}" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(img)}" />
  <script type="application/ld+json">${ldJson(ld)}</script>
  <style>#seo-fallback img{max-width:100%;height:auto}#seo-fallback a{color:inherit}</style>
  <!-- /seo -->`;
}

const FALLBACK_STYLE = "max-width:40rem;margin:4rem auto;padding:0 1.25rem;font:16px/1.6 system-ui,sans-serif";
const crumbs = `<p><a href="${SITE}/">Serdar Salim</a> · <a href="${SITE}/notes">Articles</a> · <a href="${SITE}/mana">Mana</a></p>`;

function fill(meta, body) {
  let html = page();
  const h = head(meta);
  html = /<!-- seo -->[\s\S]*?<!-- \/seo -->/.test(html)
    ? html.replace(/<!-- seo -->[\s\S]*?<!-- \/seo -->/, () => h)
    : html.replace(/<title>[^<]*<\/title>/, () => h);
  return html.replace(/<main id="seo-fallback"[^>]*>[\s\S]*?<\/main>/, () => `<main id="seo-fallback" style="${FALLBACK_STYLE}">\n${body}\n    </main>`);
}

function articlePage(p) {
  const url = noteUrl(p.slug);
  const description = summary(p);
  return fill({
    title: `${p.title} · Serdar Salim`, description, url, image: p.featuredImage, type: "article",
    ld: {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description, url,
      mainEntityOfPage: url, datePublished: p.date, dateModified: p.updated_at || p.date,
      ...(p.featuredImage ? { image: p.featuredImage } : {}), author: AUTHOR, publisher: AUTHOR,
    },
  }, `${crumbs}
      <article>
        <h1>${esc(p.title)}</h1>
        <p><time datetime="${esc(p.date)}">${esc(day(p.date))}</time></p>
        ${safe(p.content)}
      </article>`);
}

function listPage(list) {
  const url = `${SITE}/notes`;
  const description = "Serdar Salim's articles: how he works with AI, and essays on money, leadership, history and faith.";
  return fill({
    title: "Articles · Serdar Salim", description, url, type: "website",
    ld: {
      "@context": "https://schema.org", "@type": "Blog", name: "Serdar Salim's articles", url, author: AUTHOR,
      blogPost: list.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: noteUrl(p.slug), datePublished: p.date })),
    },
  }, `${crumbs}
      <h1>Articles</h1>
      <ul>
${list.map((p) => `        <li><a href="${noteUrl(p.slug)}">${esc(p.title)}</a> (${esc(day(p.date))})<br />${esc(summary(p))}</li>`).join("\n")}
      </ul>`);
}

function missingPage() {
  return fill({
    title: "Not found · Serdar Salim", description: "There's no article at this address.", url: `${SITE}/notes`, type: "website",
    ld: { "@context": "https://schema.org", "@type": "WebPage", name: "Not found" },
  }, `${crumbs}
      <h1>Not found</h1>
      <p>There's no article at this address. <a href="${SITE}/notes">See all articles</a>.</p>`);
}

function sitemap(list) {
  const lastmod = list.reduce((a, p) => (p.updated_at > a ? p.updated_at : a), "");
  const url = (loc, mod, freq, pri) => `  <url><loc>${esc(loc)}</loc>${mod ? `<lastmod>${esc(mod.slice(0, 10))}</lastmod>` : ""}<changefreq>${freq}</changefreq><priority>${pri}</priority></url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
    url(`${SITE}/`, "", "weekly", "1.0"),
    url(`${SITE}/mana`, "", "monthly", "0.9"),
    url(`${SITE}/notes`, lastmod, "weekly", "0.8"),
    ...list.map((p) => url(noteUrl(p.slug), p.updated_at || p.date, "monthly", "0.7")),
    url(`${SITE}/privacy.html`, "", "yearly", "0.2"),
  ].join("\n")}
</urlset>
`;
}

// The llms.txt convention: a plain summary of the site for AI agents, with links.
function llms(list) {
  return `# Serdar Salim

> Automation engineer in Malaysia. Builds Mana, a self-hosted AI workspace that gives Claude Code, Codex and any other MCP client one shared memory, kept as plain files on his own machine. Writes about working with AI.

## Mana

- [Mana: one memory for every AI tool, on your own machine](${SITE}/mana): what it is, how a session works, and the pattern for building your own self-hosted AI memory with MCP.
- [Live demo](${SITE}/#/tools): the real app on sample data, in the browser.

## Articles

${list.map((p) => `- [${p.title}](${noteUrl(p.slug)}): ${summary(p)}`).join("\n")}

## Elsewhere

- [GitHub](https://github.com/serdarsalim)
- [LinkedIn](https://www.linkedin.com/in/serdarsalim/)
`;
}

function send(res, status, type, body, cache) {
  res.statusCode = status;
  res.setHeader("Content-Type", type);
  res.setHeader("Cache-Control", cache);
  res.end(body);
}

const FRESH = "public, max-age=0, s-maxage=300, stale-while-revalidate=86400";
const SHORT = "public, max-age=0, s-maxage=60";

module.exports = async function handler(req, res) {
  const q = new URL(req.url, SITE).searchParams;
  const kind = (req.query && req.query.kind) || q.get("kind");
  const slug = (req.query && req.query.slug) || q.get("slug") || "";
  let list;
  try {
    list = await posts();
  } catch (e) {
    console.error(e);
    // The backend is down: browsers still get the app, which shows what it can.
    if (kind === "sitemap" || kind === "llms") return send(res, 503, "text/plain; charset=utf-8", "Try again shortly.\n", "no-store");
    return send(res, 200, "text/html; charset=utf-8", page(), "no-store");
  }
  if (kind === "sitemap") return send(res, 200, "application/xml; charset=utf-8", sitemap(list), FRESH);
  if (kind === "llms") return send(res, 200, "text/plain; charset=utf-8", llms(list), FRESH);
  if (kind === "list") return send(res, 200, "text/html; charset=utf-8", listPage(list), FRESH);
  const p = list.find((x) => x.slug === slug);
  if (!p) return send(res, 404, "text/html; charset=utf-8", missingPage(), SHORT);
  return send(res, 200, "text/html; charset=utf-8", articlePage(p), FRESH);
};
