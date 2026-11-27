import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { langLinks, pageMeta } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_URL, SCHOLAR_URL, SOM } from "@/lib/works";

const TITLE = "Publicaciones — Gabriel Bernardo Emmi Rodriguez";
const DESC = "Bibliografía de Gabriel Bernardo Emmi Rodriguez: working paper SOM y libro, con DOI y registros en Zenodo.";

export const Route = createFileRoute("/publicaciones")({
  head: () => ({ meta: pageMeta("/publicaciones", TITLE, DESC), links: langLinks("/publicaciones") }),
  component: Pubs,
});

function Pubs() {
  return (
    <SiteShell>
      <h1 className="text-4xl font-semibold">Publicaciones</h1>
      <p className="mt-4 text-muted-foreground">
        Registros canónicos en Zenodo. Perfiles:{" "}
        <a className="link" href={ORCID_URL}>ORCID</a> ·{" "}
        <a className="link" href={SCHOLAR_URL} rel="me">Google Scholar</a>.
      </p>
      <ol className="mt-10 space-y-10">
        <li className="border-l-2 border-primary pl-5">
          <p className="eyebrow">Working paper (trabajo teórico, sin revisión por pares)</p>
          <p className="mt-2">
            {AUTHOR} (2026). <Link to="/sesgo-del-observador-modelado" className="link font-serif text-lg">{SOM.title}</Link>{" "}
            (Versión {SOM.version}). Zenodo.
          </p>
          <p className="mt-2 text-sm">
            DOI: <a className="link" href={SOM.doiUrl}>{SOM.doiUrl}</a> ·{" "}
            <a className="link" href={SOM.zenodoUrl}>Registro en Zenodo</a> ·{" "}
            <a className="link" href={SOM.pdfUrl}>PDF</a>
          </p>
        </li>
        <li className="border-l-2 border-accent pl-5">
          <p className="eyebrow">Libro</p>
          <p className="mt-2">
            {AUTHOR} (2026). <Link to="/libro-por-que-me-siento-asi" className="link font-serif text-lg italic">{BOOK.title}</Link>{" "}
            (Versión {BOOK.version}). Zenodo.
          </p>
          <p className="mt-2 text-sm">
            DOI: <a className="link" href={BOOK.doiUrl}>{BOOK.doiUrl}</a> ·{" "}
            <a className="link" href={BOOK.zenodoUrl}>Registro en Zenodo</a> ·{" "}
            <a className="link" href={BOOK.pdfUrl}>PDF</a>
          </p>
        </li>
      </ol>
    </SiteShell>
  );
}
