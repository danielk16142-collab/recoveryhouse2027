import type { APIRoute } from "astro";
import { fetchPosts } from "../wix/blog/posts";
import type { PostSummary } from "../wix/blog/types";
import { SITE_URL, ES_URL } from "../i18n/utils";

// Every published blog post, in every language, with hreflang links between translations.
// Kept at the address the old Wix Editor site used, so Search Console keeps reading it.
export const GET: APIRoute = async () => {
  const all: PostSummary[] = [];
  let cursor: string | null | undefined;
  for (let i = 0; i < 20; i++) {
    const page = await fetchPosts({ limit: 100, cursor });
    all.push(...page.posts);
    cursor = page.nextCursor;
    if (!cursor) break;
  }
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const url = (p: PostSummary) => `${p.language.toLowerCase().startsWith("es") ? ES_URL : SITE_URL}/blog/${p.slug.split("/").map(encodeURIComponent).join("/")}`;
  const short = (c: string) => c.toLowerCase().split("-")[0];
  const groups = new Map<string, PostSummary[]>();
  for (const p of all) if (p.translationId) groups.set(p.translationId, [...(groups.get(p.translationId) ?? []), p]);
  const body = all
    .map((p) => {
      const sibs = (p.translationId && groups.get(p.translationId)) || [];
      const links = sibs.length > 1
        ? sibs.map((s) => `<xhtml:link rel="alternate" hreflang="${short(s.language)}" href="${esc(url(s))}"/>`).join("")
        : "";
      return `<url><loc>${esc(url(p))}</loc>${p.dateISO ? `<lastmod>${p.dateISO.slice(0, 10)}</lastmod>` : ""}${links}</url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
