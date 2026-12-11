import { ui, defaultLang, languages, type Lang } from "./ui";

export const WHATSAPP_NUMBER = "573105913708";
export const WHATSAPP_DISPLAY = "+57 310 591 3708";
export const EMAIL = "contact@recoveryhouseinmedellin.com";
export const SITE_URL = "https://www.recoveryhouseinmedellin.com";
export const SOCIAL = {
  instagram: "https://www.instagram.com/recoveryhousemed/",
  facebook: "https://www.facebook.com/recoveryhousemedellin",
};

export const langs = Object.keys(languages) as Lang[];

export function t(lang: Lang) {
  return ui[lang];
}

/** Spanish lives on its own subdomain, as on the original site (Wix sends www/es/* there). */
export const ES_URL = "https://es.recoveryhouseinmedellin.com";

/**
 * Absolute URL of "/packages" in a language: www/packages, www/fr/packages, es.…/packages.
 * Absolute on purpose: a page served on the es. host must not link to English or French
 * pages relatively, or they would open on the Spanish subdomain.
 */
export function href(lang: Lang, path = "/") {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  if (lang === "es") return ES_URL + (clean || "/");
  if (lang === defaultLang) return SITE_URL + (clean || "/");
  return `${SITE_URL}/${lang}${clean}`;
}

/** The language and language-neutral path of a URL pathname. */
export function parsePath(pathname: string): { lang: Lang; path: string } {
  const m = pathname.match(/^\/(fr|es)(\/.*)?$/);
  if (m) return { lang: m[1] as Lang, path: m[2] || "/" };
  return { lang: defaultLang, path: pathname || "/" };
}

/** wa.me link with a prefilled message. */
export function wa(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const waGreeting: Record<Lang, string> = {
  en: "Hello Recovery House! I'd like information about a recovery stay. My surgery date is: … · Clinic: …",
  fr: "Bonjour Recovery House ! J'aimerais des informations sur un séjour de convalescence. Date de ma chirurgie : … · Clinique : …",
  es: "¡Hola Recovery House! Quisiera información sobre una estadía de recuperación. Fecha de mi cirugía: … · Clínica: …",
};
