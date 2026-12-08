import { createFileRoute } from "@tanstack/react-router";
import { CvPage, cvJsonLd } from "@/components/CvPage";
import { langLinks, pageMeta } from "@/lib/i18n";

const P = "/en/cv";
export const Route = createFileRoute("/en/cv")({
  head: () => ({
    meta: pageMeta(P, "Academic and professional CV — Gabriel Emmi Rodríguez",
      "CV of Gabriel Bernardo Emmi Rodríguez: electronic engineer, professional negotiator, entrepreneur and independent researcher. Education, COP21, career, research and publications.", "profile"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: cvJsonLd("en", P) }],
  }),
  component: () => <CvPage lang="en" />,
});
