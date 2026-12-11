import { defineMiddleware } from "astro:middleware";

// The old Wix Editor site served Spanish on es.recoveryhouseinmedellin.com; the new site serves it
// at /es on www. If a request ever reaches this app on the es. host, send it to the same page on
// www, permanently. Behind Wix's proxy the public URL arrives on x-wix-forwarded-url.
const WWW = "https://www.recoveryhouseinmedellin.com";
const ES_PATHS: Record<string, string> = {
  "/": "/es",
  "/copy-of-home": "/es",
  "/policies-and-conditions": "/es/terms",
  "/services": "/es/care",
  "/benefits": "/es/care",
  "/testimonials": "/es",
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
  const path = url.pathname.replace(/\/+$/, "") || "/";
  let to: string;
  if (path.startsWith("/post/")) to = "/blog/" + path.slice(6);
  else if (path.startsWith("/blog/") || path.startsWith("/es")) to = path;
  else to = ES_PATHS[path] ?? "/es" + path;
  return new Response(null, { status: 301, headers: { Location: WWW + to + url.search } });
});
