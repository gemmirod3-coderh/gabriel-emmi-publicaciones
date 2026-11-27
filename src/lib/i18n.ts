import { SITE_ORIGIN } from "./works";

export type Lang = "es" | "en";

// Each Spanish page and its English counterpart; Spanish URLs are the original, unchanged ones.
export const PAGE_PAIRS = [
  { es: "/", en: "/en" },
  { es: "/publicaciones", en: "/en/publications" },
  { es: "/curriculum", en: "/en/cv" },
  { es: "/sesgo-del-observador-modelado", en: "/en/research/modeled-observer-bias" },
  { es: "/libro-por-que-me-siento-asi", en: "/en/book/why-do-i-feel-this-way" },
] as const;

export const abs = (path: string) => `${SITE_ORIGIN}${path}`;

export function counterpart(path: string): { lang: Lang; other: string } {
  for (const p of PAGE_PAIRS) {
    if (p.es === path) return { lang: "es", other: p.en };
    if (p.en === path) return { lang: "en", other: p.es };
  }
  return { lang: path.startsWith("/en") ? "en" : "es", other: path.startsWith("/en") ? "/" : "/en" };
}

/** Self-referencing canonical plus reciprocal hreflang es/en and x-default (Spanish original). */
export function langLinks(path: string) {
  const { lang, other } = counterpart(path);
  const es = lang === "es" ? path : other;
  const en = lang === "en" ? path : other;
  return [
    { rel: "canonical", href: abs(path) },
    { rel: "alternate", hrefLang: "es", href: abs(es) },
    { rel: "alternate", hrefLang: "en", href: abs(en) },
    { rel: "alternate", hrefLang: "x-default", href: abs(es) },
  ];
}

export function pageMeta(path: string, title: string, description: string, ogType = "website") {
  const { lang } = counterpart(path);
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: abs(path) },
    { property: "og:locale", content: lang === "es" ? "es_AR" : "en_US" },
    { property: "og:locale:alternate", content: lang === "es" ? "en_US" : "es_AR" },
    { name: "twitter:card", content: "summary" },
  ];
}
