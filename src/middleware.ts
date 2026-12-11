import { defineMiddleware } from "astro:middleware";

// Spanish lives on es.recoveryhouseinmedellin.com, as on the original Wix Editor site: Wix sends
// www…/es/* to the subdomain, and requests on the es. host arrive here with the plain path
// ("/packages"). Serve them from the /es pages, keep blog posts as they are, and send the old
// Editor addresses to their new pages on the same host. The public URL comes on
// x-wix-forwarded-url behind Wix's proxy.
const ES_REDIRECTS: Record<string, string> = {
  "/copy-of-home": "/",
  "/policies-and-conditions": "/terms",
  "/services": "/care",
  "/benefits": "/care",
  "/testimonials": "/",
};

export const onRequest = defineMiddleware((context, next) => {
  const forwarded = context.request.headers.get("x-wix-forwarded-url");
  let url: URL;
  try {
    url = new URL(forwarded && URL.canParse(forwarded) ? forwarded : context.request.url);
  } catch {
    return next();
  }
  if (!url.hostname.startsWith("es.")) return next();
  // Already rewritten to a Spanish page (the rewrite runs this middleware again).
  const internal = context.url.pathname;
  if (internal === "/es" || internal.startsWith("/es/")) return next();

  const path = url.pathname.replace(/\/+$/, "") || "/";
  const go = (to: string) =>
    new Response(null, { status: 301, headers: { Location: `${url.origin}${to}${url.search}` } });

  if (path.startsWith("/post/")) return go("/blog/" + path.slice(6));
  if (ES_REDIRECTS[path]) return go(ES_REDIRECTS[path]);
  if (path === "/es" || path.startsWith("/es/")) return go(path.slice(3) || "/");
  // Posts, tags, categories, sitemaps, assets and Wix internals are language-neutral.
  if (path.startsWith("/blog/") || path.startsWith("/_") || /\.[a-z0-9]+$/i.test(path)) return next();
  return context.rewrite("/es" + (path === "/" ? "" : path));
});
