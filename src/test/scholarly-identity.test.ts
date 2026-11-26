import { describe, expect, it } from "vitest";

import { ORCID_URL, SCHOLAR_URL } from "@/lib/works";
import { Route as HomeRoute } from "@/routes/index";

type HeadResult = { scripts?: { type?: string; children?: string }[] };

describe("Scholarly identity links", () => {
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
    expect(person.sameAs).toEqual([
      "https://orcid.org/0009-0007-4586-6325",
      "https://scholar.google.com/citations?user=M5YNrVwAAAAJ&hl=es",
    ]);
  });
});
