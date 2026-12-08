import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { abs, langLinks, pageMeta } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_ID, ORCID_URL, SCHOLAR_URL, SOM } from "@/lib/works";

const P = "/en";
const TITLE = "Gabriel Bernardo Emmi Rodríguez — Independent researcher";
const DESC =
  "Independent researcher; work on adaptive digital infrastructures, configuration of the reference context, social comparison and behavioral psychology.";

export const Route = createFileRoute("/en/")({
  head: () => ({
    meta: pageMeta(P, TITLE, DESC, "profile"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "Person", name: AUTHOR, description: DESC, url: abs(P), mainEntityOfPage: abs(P),
      sameAs: [ORCID_URL, SCHOLAR_URL], identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: ORCID_ID },
    }) }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <p className="eyebrow">Researcher profile</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-semibold">{AUTHOR}</h1>
      <p className="mt-6 text-lg text-foreground/90">{DESC}</p>
      <p className="mt-4">ORCID: <a className="link" href={ORCID_URL} rel="me">{ORCID_URL}</a></p>
      <p className="mt-2">Google Scholar: <a className="link" href={SCHOLAR_URL} rel="me">{SCHOLAR_URL}</a></p>
      <h2 className="mt-14 text-2xl font-semibold">Works</h2>
      <ul className="mt-6 space-y-8">
        <li>
          <p className="eyebrow">Working paper · Theoretical work · 2026 · In Spanish</p>
          <h3 className="mt-2 text-xl"><Link to="/en/research/modeled-observer-bias" className="link">{SOM.title}</Link></h3>
          <p className="mt-1 text-sm text-muted-foreground">[Modeled Observer Bias (SOM): adaptive configuration of the reference context through digital infrastructures of selection, personalization, generation and mediation]</p>
        </li>
        <li>
          <p className="eyebrow">Book · 2026 · In Spanish</p>
          <h3 className="mt-2 text-xl"><Link to="/en/book/why-do-i-feel-this-way" className="link">{BOOK.title}</Link></h3>
          <p className="mt-1 text-sm text-muted-foreground">[Why do I feel this way if my life is fine?]</p>
        </li>
      </ul>
      <p className="mt-10">
        <Link to="/en/publications" className="btn-outline">All publications</Link>{" "}
        <Link to="/en/cv" className="btn-outline">Academic CV</Link>
      </p>
    </SiteShell>
  );
}
