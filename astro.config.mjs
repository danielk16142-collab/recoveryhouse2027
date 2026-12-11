import cacheWix from "@wix/astro-wix-hosting-adapter/cache";
import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';
import wix from "@wix/astro";
import wixPages from "@wix/astro-pages";

import react from "@astrojs/react";
import wixHostingAdapter from "@wix/astro-wix-hosting-adapter";

// https://astro.build/config
export default defineConfig({
  cache: { provider: cacheWix() },
  routeRules: {
    "/": {"maxAge":3600},
    "/blog": {"maxAge":3600},
    "/blog/[...slug]": {"maxAge":3600},
    "/blog/tag/[slug]": {"maxAge":3600},
    "/blog/category/[slug]": {"maxAge":3600},
    "/packages": {"maxAge":3600},
    "/the-house": {"maxAge":3600},
    "/care": {"maxAge":3600},
    "/wellness": {"maxAge":3600},
    "/faq": {"maxAge":3600},
    "/contact": {"maxAge":3600},
    "/terms": {"maxAge":3600},
    "/fr": {"maxAge":3600},
    "/fr/blog": {"maxAge":3600},
    "/es/blog": {"maxAge":3600},
    "/es": {"maxAge":3600},
    "/fr/packages": {"maxAge":3600},
    "/fr/the-house": {"maxAge":3600},
    "/fr/care": {"maxAge":3600},
    "/fr/wellness": {"maxAge":3600},
    "/fr/faq": {"maxAge":3600},
    "/fr/contact": {"maxAge":3600},
    "/fr/terms": {"maxAge":3600},
    "/es/packages": {"maxAge":3600},
    "/es/the-house": {"maxAge":3600},
    "/es/care": {"maxAge":3600},
    "/es/wellness": {"maxAge":3600},
    "/es/faq": {"maxAge":3600},
    "/es/contact": {"maxAge":3600},
    "/es/terms": {"maxAge":3600},
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [wix(), wixPages(), react()],
  security: { checkOrigin: false },
  // Old Wix Editor addresses keep working
  redirects: {
    "/policies-and-conditions": "/terms",
    "/fr/policies-and-conditions": "/fr/terms",
    "/services": "/care",
    "/benefits": "/care",
    "/testimonials": "/",
    "/copy-of-home": "/",
    "/es/policies-and-conditions": "/es/terms",
    "/es/services": "/es/care",
    "/fr/services": "/fr/care",
    "/es/testimonials": "/es",
    "/fr/testimonials": "/fr",
    "/fr/copy-of-home": "/fr",
    "/es/copy-of-home": "/es",
    "/blog-categories-sitemap.xml": "/sitemap.xml",
  },
  adapter: wixHostingAdapter(),

  image: {
    domains: ["static.wixstatic.com"],
  },

  output: "server",
});