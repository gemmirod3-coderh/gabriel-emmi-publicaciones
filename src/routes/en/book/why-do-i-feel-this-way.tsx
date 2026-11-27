import { createFileRoute, Link } from "@tanstack/react-router";
import { MetaRow, SiteShell } from "@/components/SiteShell";
import { abs, langLinks, pageMeta } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_ID, ORCID_URL } from "@/lib/works";

const P = "/en/book/why-do-i-feel-this-way";
const DESC = `Book in Spanish by ${AUTHOR} (2026, version 0.1), open access on Zenodo under CC BY-NC-ND 4.0. No separate English edition exists.`;

export const Route = createFileRoute("/en/book/why-do-i-feel-this-way")({
  head: () => ({
    meta: pageMeta(P, `${BOOK.title} [Why do I feel this way if my life is fine?] — Book by ${AUTHOR}`, DESC, "book"),
    links: langLinks(P),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage", url: abs(P), inLanguage: "en", name: "Book overview (English)",
      about: { "@type": "Book", name: BOOK.title, inLanguage: "es", url: abs(BOOK.path), author: { "@type": "Person", name: AUTHOR, sameAs: ORCID_URL },
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: BOOK.doi, url: BOOK.doiUrl } },
    }) }],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteShell>
      <article>
        <p className="eyebrow">Book · Version {BOOK.version} · In Spanish</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold italic" lang="es">{BOOK.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">[Why do I feel this way if my life is fine?]</p>
        <p className="mt-5"><a className="link" href={ORCID_URL} rel="author">{AUTHOR}</a></p>
        <p className="mt-4 inline-block rounded-sm bg-secondary px-3 py-1.5 text-sm">
          The bracketed title is a descriptive translation. There is no separate English edition.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={BOOK.pdfUrl}>Download PDF (Spanish)</a>
          <a className="btn-outline" href={BOOK.zenodoUrl}>Official Zenodo record</a>
        </div>
        <dl className="mt-10">
          <MetaRow label="Author">{AUTHOR}</MetaRow>
          <MetaRow label="ORCID"><a className="link" href={ORCID_URL}>{ORCID_ID}</a></MetaRow>
          <MetaRow label="Type">Book</MetaRow>
          <MetaRow label="Version">{BOOK.version}</MetaRow>
          <MetaRow label="Date"><time dateTime={BOOK.date}>{BOOK.date}</time></MetaRow>
          <MetaRow label="DOI (edition)"><a className="link" href={BOOK.doiUrl}>{BOOK.doiUrl}</a></MetaRow>
          <MetaRow label="DOI (concept)"><a className="link" href={BOOK.conceptDoiUrl}>{BOOK.conceptDoiUrl}</a></MetaRow>
          <MetaRow label="License"><a className="link" href={BOOK.licenseUrl}>{BOOK.license}</a></MetaRow>
        </dl>
        <section className="mt-10 space-y-3 text-sm">
          <h2 className="text-xl font-semibold">License and redistribution</h2>
          <p>Distributed under <a className="link" href={BOOK.licenseUrl}>{BOOK.license}</a>: it may be shared with attribution, for non-commercial purposes only and without modifications.</p>
        </section>
        <section className="mt-10 text-sm text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">How to cite</h2>
          <p className="mt-2">{AUTHOR} (2026). <em lang="es">{BOOK.title}</em> (Version {BOOK.version}). Zenodo. {BOOK.doiUrl}</p>
          <p className="mt-6">Spanish page: <Link to="/libro-por-que-me-siento-asi" className="link">¿Por qué me siento así si mi vida está bien?</Link>. See also <Link to="/en/publications" className="link">all publications</Link>.</p>
        </section>
      </article>
    </SiteShell>
  );
}
