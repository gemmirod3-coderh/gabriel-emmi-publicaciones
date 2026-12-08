import { describe, expect, it } from "vitest";

import { AUTHOR, ORCID_URL, SCHOLAR_URL, SITE_NAME, SOM } from "@/lib/works";
import { Route as HomeRoute } from "@/routes/index";
import { Route as SomRoute } from "@/routes/sesgo-del-observador-modelado";

type HeadResult = { scripts?: { type?: string; children?: string }[] };

describe("Scholarly identity links", () => {
  it("uses the author-approved accented canonical presentation", () => {
    expect(AUTHOR).toBe("Gabriel Bernardo Emmi Rodríguez");
    expect(SITE_NAME).toBe("Gabriel Bernardo Emmi Rodríguez — Publicaciones");
  });

  it("uses a root-level PDF next to the Spanish abstract landing page", () => {
    expect(SOM.fulltextPath).toBe("/som-v3.pdf");
    expect(SOM.pdfUrl).toBe("https://gabriel-emmi-publicaciones.lovable.app/som-v3.pdf");
    expect(SOM.upstreamPdfUrl).toBe("https://zenodo.org/api/records/23695153/files/SOM_Sesgo_del_Observador_Modelado_v3.pdf/content");
  });

  it("keeps citation metadata, alternate and encoding on the same local PDF", () => {
    const head = (SomRoute.options.head as unknown as () => {
      meta: { name?: string; content?: string }[];
      links: { rel?: string; type?: string; href?: string }[];
      scripts: { children?: string }[];
    })();
    expect(head.meta.find((entry) => entry.name === "citation_pdf_url")?.content)
      .toBe("https://gabriel-emmi-publicaciones.lovable.app/som-v3.pdf");
    expect(head.meta.find((entry) => entry.name === "citation_author")?.content)
      .toBe("Emmi Rodríguez, Gabriel Bernardo");
    expect(head.links.find((entry) => entry.type === "application/pdf")?.href).toBe(SOM.pdfUrl);
    const work = JSON.parse(head.scripts[0]?.children ?? "{}");
    expect(work.encoding.contentUrl).toBe(SOM.pdfUrl);
  });

  it("uses the exact canonical Google Scholar and ORCID profile URLs", () => {
    expect(SCHOLAR_URL).toBe("https://scholar.google.com/citations?user=M5YNrVwAAAAJ&hl=es");
    expect(ORCID_URL).toBe("https://orcid.org/0009-0007-4586-6325");
  });

  it("lists ORCID and Google Scholar in the Person JSON-LD sameAs array", () => {
    const headFn = HomeRoute.options.head;
    expect(typeof headFn).toBe("function");

    const head = (headFn as unknown as (ctx: { loaderData?: { origin?: string } }) => HeadResult)({
      loaderData: { origin: "https://gabriel-emmi-publicaciones.lovable.app" },
    });

    const script = head.scripts?.find((entry) => entry.type === "application/ld+json");
    expect(script?.children).toBeTruthy();

    const person = JSON.parse(script?.children ?? "{}");
    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe("Gabriel Bernardo Emmi Rodríguez");
    expect(person.url).toBe("https://gabriel-emmi-publicaciones.lovable.app/");
    expect(person.mainEntityOfPage).toBe(person.url);
    expect(person.sameAs).toEqual([
      "https://orcid.org/0009-0007-4586-6325",
      "https://scholar.google.com/citations?user=M5YNrVwAAAAJ&hl=es",
    ]);
  });
});
