import { createFileRoute, Link } from "@tanstack/react-router";
import { MetaRow, SiteShell } from "@/components/SiteShell";
import { getRequestOrigin } from "@/lib/origin.functions";
import { AUTHOR, BOOK, ORCID_ID, ORCID_URL } from "@/lib/works";

const DESC = `Libro de ${AUTHOR} (2026, versión 0.1), de acceso abierto en Zenodo bajo licencia CC BY-NC-ND 4.0.`;

export const Route = createFileRoute("/libro-por-que-me-siento-asi")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => {
    const url = `${loaderData?.origin ?? ""}${BOOK.path}`;
    return {
      meta: [
        { title: `${BOOK.title} — Libro de ${AUTHOR}` },
        { name: "description", content: DESC },
        { property: "og:title", content: BOOK.title },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "book" },
        { name: "twitter:card", content: "summary" },
        { property: "og:url", content: url },
        { property: "book:release_date", content: BOOK.date },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            name: BOOK.title,
            author: { "@type": "Person", name: AUTHOR, sameAs: ORCID_URL },
            datePublished: BOOK.date,
            version: BOOK.version,
            bookFormat: "https://schema.org/EBook",
            inLanguage: "es",
            identifier: { "@type": "PropertyValue", propertyID: "DOI", value: BOOK.doi, url: BOOK.doiUrl },
            sameAs: [BOOK.doiUrl, BOOK.zenodoUrl],
            license: BOOK.licenseUrl,
            isAccessibleForFree: true,
            isPartOf: { "@type": "CreativeWork", name: "Zenodo", url: BOOK.zenodoUrl },
            encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: BOOK.pdfUrl },
            url,
          }),
        },
      ],
    };
  },
  component: BookPage,
});

function BookPage() {
  return (
    <SiteShell>
      <article>
        <p className="eyebrow">Libro · Versión {BOOK.version}</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold italic">{BOOK.title}</h1>
        <p className="mt-5"><a className="link" href={ORCID_URL} rel="author">{AUTHOR}</a></p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={BOOK.pdfUrl}>Descargar PDF</a>
          <a className="btn-outline" href={BOOK.zenodoUrl}>Registro oficial en Zenodo</a>
        </div>

        <dl className="mt-10">
          <MetaRow label="Autor">{AUTHOR}</MetaRow>
          <MetaRow label="ORCID"><a className="link" href={ORCID_URL}>{ORCID_ID}</a></MetaRow>
          <MetaRow label="Tipo">Libro</MetaRow>
          <MetaRow label="Versión">{BOOK.version}</MetaRow>
          <MetaRow label="Fecha"><time dateTime={BOOK.date}>{BOOK.date}</time></MetaRow>
          <MetaRow label="DOI (edición)"><a className="link" href={BOOK.doiUrl}>{BOOK.doiUrl}</a></MetaRow>
          <MetaRow label="DOI (concepto)"><a className="link" href={BOOK.conceptDoiUrl}>{BOOK.conceptDoiUrl}</a></MetaRow>
          <MetaRow label="Licencia"><a className="link" href={BOOK.licenseUrl}>{BOOK.license}</a></MetaRow>
        </dl>

        <section className="mt-10 space-y-3 text-sm">
          <h2 className="text-xl font-semibold">Licencia y redistribución</h2>
          <p>
            Esta obra se distribuye bajo <a className="link" href={BOOK.licenseUrl}>{BOOK.license}</a>: puede
            compartirse citando al autor, solo con fines no comerciales y sin modificaciones.
          </p>
          <p className="text-muted-foreground">
            Nota: el registro de Zenodo muestra actualmente el apellido como «Rodriguez» (sin tilde);
            en este sitio se usa la forma normalizada «Rodríguez».
          </p>
        </section>

        <section className="mt-10 text-sm text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">Cómo citar</h2>
          <p className="mt-2">
            {AUTHOR} (2026). <em>{BOOK.title}</em> (Versión {BOOK.version}). Zenodo. {BOOK.doiUrl}
          </p>
          <p className="mt-6">
            Del mismo autor, el working paper teórico{" "}
            <Link to="/sesgo-del-observador-modelado" className="link">Sesgo del Observador Modelado (SOM)</Link>.
            Ver <Link to="/publicaciones" className="link">todas las publicaciones</Link>.
          </p>
        </section>
      </article>
    </SiteShell>
  );
}
