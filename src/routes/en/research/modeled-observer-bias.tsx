import { createFileRoute, Link } from "@tanstack/react-router";
import { MetaRow, SiteShell } from "@/components/SiteShell";
import { abs, langLinks, pageMeta } from "@/lib/i18n";
import { AUTHOR, ORCID_ID, ORCID_URL, SOM } from "@/lib/works";

const P = "/en/research/modeled-observer-bias";
const DESC =
  "English overview of the theoretical working paper (v3.0, 2026) by Gabriel Bernardo Emmi Rodriguez on Modeled Observer Bias (SOM). The paper is in Spanish; the Spanish page is the bibliographic record.";

// English mirror: no citation_* tags, so Google Scholar sees one record (the Spanish page).
export const Route = createFileRoute("/en/research/modeled-observer-bias")({
  head: () => ({
    meta: pageMeta(P, `Modeled Observer Bias (SOM) — Working paper v3.0 · ${AUTHOR}`, DESC, "article"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage", url: abs(P), inLanguage: "en", name: "Modeled Observer Bias (SOM) — English overview",
      about: { "@type": "ScholarlyArticle", additionalType: "Working paper", name: SOM.title, inLanguage: "es", url: abs(SOM.path),
        author: { "@type": "Person", name: AUTHOR, sameAs: ORCID_URL },
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: SOM.doi, url: SOM.doiUrl } },
    }) }],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteShell>
      <article>
        <p className="eyebrow">Working paper · Version {SOM.version} · In Spanish</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold" lang="es">{SOM.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">[Modeled Observer Bias (SOM): adaptive configuration of the reference context through digital infrastructures of selection, personalization, generation and mediation]</p>
        <p className="mt-5"><a className="link" href={ORCID_URL} rel="author">{AUTHOR}</a></p>
        <p className="mt-4 inline-block rounded-sm bg-secondary px-3 py-1.5 text-sm">
          Theoretical work; it reports no original empirical data. Working paper, not a peer-reviewed journal article.
          The English title is a descriptive translation; there is no separate English edition or DOI.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={SOM.pdfUrl}>Download PDF (Spanish)</a>
          <a className="btn-outline" href={SOM.zenodoUrl}>Official Zenodo record</a>
        </div>
        <dl className="mt-10">
          <MetaRow label="Author">{AUTHOR}</MetaRow>
          <MetaRow label="ORCID"><a className="link" href={ORCID_URL}>{ORCID_ID}</a></MetaRow>
          <MetaRow label="Type">{SOM.type}</MetaRow>
          <MetaRow label="Version">{SOM.version}</MetaRow>
          <MetaRow label="Published"><time dateTime={SOM.date}>{SOM.date}</time></MetaRow>
          <MetaRow label="DOI (version)"><a className="link" href={SOM.doiUrl}>{SOM.doiUrl}</a></MetaRow>
          <MetaRow label="DOI (concept)"><a className="link" href={SOM.conceptDoiUrl}>{SOM.conceptDoiUrl}</a></MetaRow>
          <MetaRow label="License"><a className="link" href={SOM.licenseUrl}>{SOM.license}</a></MetaRow>
          <MetaRow label="Earlier versions">
            {SOM.earlier.map((v, i) => (<span key={v.url}>{i > 0 && " · "}{v.label.replace("Versión", "Version")}: <a className="link" href={v.url}>{v.url}</a></span>))}
          </MetaRow>
        </dl>
        <section className="mt-12" aria-labelledby="abstract">
          <h2 id="abstract" className="text-2xl font-semibold">Abstract</h2>
          <p className="mt-4 font-serif text-lg leading-relaxed">{SOM.abstractEn}</p>
        </section>
        <section className="mt-10" aria-labelledby="kw">
          <h2 id="kw" className="text-2xl font-semibold">Keywords</h2>
          <ul className="mt-4 flex flex-wrap gap-2">{SOM.keywords.map((k) => <li key={k} className="rounded-sm border border-border px-2.5 py-1 text-sm">{k}</li>)}</ul>
        </section>
        <section className="mt-10 text-sm text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">How to cite</h2>
          <p className="mt-2">{AUTHOR} (2026). <em lang="es">{SOM.title}</em> (Version {SOM.version}) [Working paper]. Zenodo. {SOM.doiUrl}</p>
          <p className="mt-6">Zenodo is the canonical record and DOI authority. Spanish page: <Link to="/sesgo-del-observador-modelado" className="link">Sesgo del Observador Modelado (SOM)</Link>. See also <Link to="/en/publications" className="link">all publications</Link>.</p>
        </section>
      </article>
    </SiteShell>
  );
}
