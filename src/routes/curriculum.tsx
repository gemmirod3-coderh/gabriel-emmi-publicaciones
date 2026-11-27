import { createFileRoute } from "@tanstack/react-router";
import { CvPage, cvJsonLd } from "@/components/CvPage";
import { langLinks, pageMeta } from "@/lib/i18n";

const P = "/curriculum";
export const Route = createFileRoute("/curriculum")({
  head: () => ({
    meta: pageMeta(P, "Currículum académico — Gabriel Bernardo Emmi Rodriguez",
      "CV de Gabriel Bernardo Emmi Rodriguez: ingeniero electrónico, investigador independiente; formación, especialización profesional, líneas de investigación y publicaciones.", "profile"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: cvJsonLd("es", P) }],
  }),
  component: () => <CvPage lang="es" />,
});
