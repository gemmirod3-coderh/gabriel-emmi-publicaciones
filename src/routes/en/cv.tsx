import { createFileRoute } from "@tanstack/react-router";
import { CvPage, cvJsonLd } from "@/components/CvPage";
import { langLinks, pageMeta } from "@/lib/i18n";

const P = "/en/cv";
export const Route = createFileRoute("/en/cv")({
  head: () => ({
    meta: pageMeta(P, "Academic CV — Gabriel Bernardo Emmi Rodriguez",
      "CV of Gabriel Bernardo Emmi Rodriguez: electronic engineer and independent researcher; training, professional specialization, research interests and publications.", "profile"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: cvJsonLd("en", P) }],
  }),
  component: () => <CvPage lang="en" />,
});
