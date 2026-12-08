import { createFileRoute } from "@tanstack/react-router";
import { CvPage, cvJsonLd } from "@/components/CvPage";
import { langLinks, pageMeta } from "@/lib/i18n";

const P = "/curriculum";
export const Route = createFileRoute("/curriculum")({
  head: () => ({
    meta: pageMeta(P, "Currículum académico y profesional — Gabriel Emmi Rodríguez",
      "Currículum de Gabriel Bernardo Emmi Rodríguez: ingeniero electrónico, negociador profesional, empresario e investigador independiente. Formación, COP21, trayectoria, investigación y publicaciones.", "profile"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: cvJsonLd("es", P) }],
  }),
  component: () => <CvPage lang="es" />,
});
