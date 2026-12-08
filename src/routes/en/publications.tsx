import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { langLinks, pageMeta } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_URL, SCHOLAR_URL, SOM } from "@/lib/works";

const P = "/en/publications";
export const Route = createFileRoute("/en/publications")({
  head: () => ({
    meta: pageMeta(P, "Publications — Gabriel Bernardo Emmi Rodríguez",
      "Bibliography of Gabriel Bernardo Emmi Rodríguez: the SOM working paper and a book, with DOIs and Zenodo records."),
    links: langLinks(P),
  }),
  component: Pubs,
});

function Pubs() {
  return (
    <SiteShell>
      <h1 className="text-4xl font-semibold">Publications</h1>
      <p className="mt-4 text-muted-foreground">
        Canonical records on Zenodo. Profiles: <a className="link" href={ORCID_URL}>ORCID</a> ·{" "}
        <a className="link" href={SCHOLAR_URL} rel="me">Google Scholar</a>. Both works are written in Spanish.
      </p>
      <ol className="mt-10 space-y-10">
        <li className="border-l-2 border-primary pl-5">
          <p className="eyebrow">Working paper (theoretical work, not peer reviewed)</p>
          <p className="mt-2">{AUTHOR} (2026). <Link to="/en/research/modeled-observer-bias" className="link font-serif text-lg">{SOM.title}</Link> (Version {SOM.version}). Zenodo.</p>
          <p className="mt-1 text-sm text-muted-foreground">[Modeled Observer Bias (SOM): adaptive configuration of the reference context through digital infrastructures of selection, personalization, generation and mediation]</p>
          <p className="mt-2 text-sm">DOI: <a className="link" href={SOM.doiUrl}>{SOM.doiUrl}</a> · <a className="link" href={SOM.zenodoUrl}>Zenodo record</a> · <a className="link" href={SOM.pdfUrl}>PDF</a></p>
        </li>
        <li className="border-l-2 border-accent pl-5">
          <p className="eyebrow">Book</p>
          <p className="mt-2">{AUTHOR} (2026). <Link to="/en/book/why-do-i-feel-this-way" className="link font-serif text-lg italic">{BOOK.title}</Link> (Version {BOOK.version}). Zenodo.</p>
          <p className="mt-1 text-sm text-muted-foreground">[Why do I feel this way if my life is fine?]</p>
          <p className="mt-2 text-sm">DOI: <a className="link" href={BOOK.doiUrl}>{BOOK.doiUrl}</a> · <a className="link" href={BOOK.zenodoUrl}>Zenodo record</a> · <a className="link" href={BOOK.pdfUrl}>PDF</a></p>
        </li>
      </ol>
    </SiteShell>
  );
}
