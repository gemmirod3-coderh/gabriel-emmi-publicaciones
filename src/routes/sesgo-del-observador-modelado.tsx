import { createFileRoute, Link } from "@tanstack/react-router";
import { MetaRow, SiteShell } from "@/components/SiteShell";
import { getRequestOrigin } from "@/lib/origin.functions";
import { AUTHOR, ORCID_ID, ORCID_URL, SOM } from "@/lib/works";

const DESC =
  "Working paper teórico (v3.0, 2026) de Gabriel Bernardo Emmi Rodríguez sobre el Sesgo del Observador Modelado (SOM) y la configuración adaptativa del contexto de referencia.";

export const Route = createFileRoute("/sesgo-del-observador-modelado")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => {
    const url = `${loaderData?.origin ?? ""}${SOM.path}`;
    const pdfUrl = `${loaderData?.origin ?? ""}${SOM.fulltextPath}`;
    const d = SOM.date.replaceAll("-", "/");
    return {
      meta: [
        { title: `${SOM.shortTitle} — Working paper v3.0 · ${AUTHOR}` },
        { name: "description", content: DESC },
        { property: "og:title", content: SOM.title },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        { property: "og:url", content: url },
        { name: "citation_title", content: SOM.title },
        { name: "citation_author", content: AUTHOR },
        { name: "citation_author_orcid", content: ORCID_URL },
        { name: "citation_publication_date", content: d },
        { name: "citation_online_date", content: d },
        { name: "citation_pdf_url", content: pdfUrl },
        { name: "citation_doi", content: SOM.doi },
        { name: "citation_abstract", content: SOM.abstractEn },
        { name: "citation_keywords", content: SOM.keywords.join("; ") },
        { name: "citation_language", content: "es" },
        { name: "citation_fulltext_html_url", content: url },
        { name: "DC.identifier", content: `doi:${SOM.doi}` },
        { name: "DC.rights", content: SOM.licenseUrl },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "alternate", type: "application/pdf", href: pdfUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            additionalType: "Working paper",
            headline: SOM.title,
            name: SOM.title,
            author: { "@type": "Person", name: AUTHOR, sameAs: ORCID_URL, identifier: ORCID_ID },
            datePublished: SOM.date,
            version: SOM.version,
            inLanguage: "es",
            abstract: SOM.abstractEn,
            keywords: SOM.keywords.join(", "),
            identifier: { "@type": "PropertyValue", propertyID: "DOI", value: SOM.doi, url: SOM.doiUrl },
            sameAs: [SOM.doiUrl, SOM.zenodoUrl],
            isAccessibleForFree: true,
            license: SOM.licenseUrl,
            isPartOf: { "@type": "CreativeWork", name: "Zenodo", url: SOM.zenodoUrl },
            encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: pdfUrl },
            url,
            mainEntityOfPage: url,
          }),
        },
      ],
    };
  },
  component: SomPage,
});

function SomPage() {
  return (
    <SiteShell>
      <article>
        <p className="eyebrow">Working paper · Versión {SOM.version}</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">{SOM.title}</h1>
        <p className="mt-5">
          <a className="link" href={ORCID_URL} rel="author">{AUTHOR}</a>
        </p>
        <p className="mt-4 inline-block rounded-sm bg-secondary px-3 py-1.5 text-sm">
          Trabajo teórico; no presenta datos empíricos originales. Working paper, no es un artículo
          de revista con revisión por pares.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={SOM.fulltextPath}>Descargar PDF</a>
          <a className="btn-outline" href={SOM.zenodoUrl}>Registro oficial en Zenodo</a>
        </div>

        <dl className="mt-10">
          <MetaRow label="Autor">{AUTHOR}</MetaRow>
          <MetaRow label="ORCID"><a className="link" href={ORCID_URL}>{ORCID_ID}</a></MetaRow>
          <MetaRow label="Tipo">{SOM.type}</MetaRow>
          <MetaRow label="Versión">{SOM.version}</MetaRow>
          <MetaRow label="Publicado"><time dateTime={SOM.date}>{SOM.date}</time></MetaRow>
          <MetaRow label="DOI (versión)"><a className="link" href={SOM.doiUrl}>{SOM.doiUrl}</a></MetaRow>
          <MetaRow label="DOI (concepto)"><a className="link" href={SOM.conceptDoiUrl}>{SOM.conceptDoiUrl}</a></MetaRow>
          <MetaRow label="Licencia"><a className="link" href={SOM.licenseUrl}>{SOM.license}</a></MetaRow>
          <MetaRow label="Versiones previas">
            {SOM.earlier.map((v, i) => (
              <span key={v.url}>
                {i > 0 && " · "}
                {v.label}: <a className="link" href={v.url}>{v.url}</a>
              </span>
            ))}
          </MetaRow>
        </dl>

        <section className="mt-12" lang="en" aria-labelledby="abstract">
          <h2 id="abstract" className="text-2xl font-semibold">Abstract</h2>
          <p className="mt-4 font-serif text-lg leading-relaxed">{SOM.abstractEn}</p>
        </section>

        <section className="mt-10" aria-labelledby="resumen">
          <h2 id="resumen" className="text-2xl font-semibold">Resumen</h2>
          <p className="mt-4 font-serif text-lg leading-relaxed">{SOM.resumenEs}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            El resumen completo en español está disponible en el{" "}
            <a className="link" href={SOM.zenodoUrl}>registro oficial en Zenodo</a>.
          </p>
        </section>

        <section className="mt-10" aria-labelledby="kw">
          <h2 id="kw" className="text-2xl font-semibold">Palabras clave</h2>
          <ul className="mt-4 flex flex-wrap gap-2" lang="en">
            {SOM.keywords.map((k) => (
              <li key={k} className="rounded-sm border border-border px-2.5 py-1 text-sm">{k}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 text-sm text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">Cómo citar</h2>
          <p className="mt-2">
            {AUTHOR} (2026). <em>{SOM.title}</em> (Versión {SOM.version}) [Working paper]. Zenodo.{" "}
            {SOM.doiUrl}
          </p>
          <p className="mt-6">
            Zenodo es el registro canónico y la autoridad del DOI. Otro trabajo del autor: el libro{" "}
            <Link to="/libro-por-que-me-siento-asi" className="link">¿Por qué me siento así si mi vida está bien?</Link>.
            Ver también <Link to="/publicaciones" className="link">todas las publicaciones</Link>.
          </p>
        </section>
      </article>
    </SiteShell>
  );
}
