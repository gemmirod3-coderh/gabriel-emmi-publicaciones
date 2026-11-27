import { createFileRoute } from "@tanstack/react-router";
import { abs, PAGE_PAIRS } from "@/lib/i18n";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const entry = (loc: string, es: string, en: string) =>
          `  <url>\n    <loc>${abs(loc)}</loc>\n    <xhtml:link rel="alternate" hreflang="es" href="${abs(es)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(es)}"/>\n  </url>`;
        const urls = PAGE_PAIRS.flatMap((p) => [entry(p.es, p.es, p.en), entry(p.en, p.es, p.en)]).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
