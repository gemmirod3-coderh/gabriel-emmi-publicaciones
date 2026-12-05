import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CV } from "@/lib/cv";
import { abs, type Lang } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_ID, ORCID_URL, SCHOLAR_URL, SITE_ORIGIN, SOM } from "@/lib/works";

export function cvJsonLd(lang: Lang, path: string) {
  const c = CV[lang];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs(path),
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      name: AUTHOR,
      description: c.profile,
      jobTitle: lang === "es" ? "Investigador independiente" : "Independent researcher",
      knowsAbout: c.knowsAbout,
      sameAs: [ORCID_URL, SCHOLAR_URL],
      identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: ORCID_ID },
    },
  });
}

const ROUTES = {
  es: { som: "/sesgo-del-observador-modelado", book: "/libro-por-que-me-siento-asi" },
  en: { som: "/en/research/modeled-observer-bias", book: "/en/book/why-do-i-feel-this-way" },
} as const;

const ext = { target: "_blank", rel: "noopener noreferrer", className: "link break-words" } as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-border pt-6">
      <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function List({ items }: { items: readonly string[] }) {
  return <ul className="list-disc space-y-1 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}

export function CvPage({ lang }: { lang: Lang }) {
  const c = CV[lang];
  const s = c.sections;
  const r = ROUTES[lang];
  return (
    <SiteShell>
      <header>
        <h1 className="break-words text-3xl font-semibold sm:text-4xl">{c.heading}</h1>
        <p className="mt-2 font-serif text-lg sm:text-xl">{c.subtitle}</p>
        <p className="mt-2 text-sm text-muted-foreground">{c.tagline}</p>
      </header>

      <Section title={s.profile}><p>{c.profile}</p></Section>

      <Section title={s.education}><List items={c.education} /></Section>

      <Section title={s.cop}>
        <p className="font-medium">{c.cop.title}</p>
        <List items={c.cop.items} />
        <p>{c.cop.linksLabel}</p>
        <ul className="list-disc space-y-1 pl-5">
          {c.cop.links.map((l) => <li key={l.url}>{l.label}: <a href={l.url} {...ext}>{l.url}</a></li>)}
        </ul>
        <p className="text-sm text-muted-foreground">{c.cop.linksNote}</p>
      </Section>

      <Section title={s.business}>
        <p className="font-medium">{c.business.title}</p>
        <p>{c.business.description}</p>
        <p>{c.business.areasLabel}</p>
        <List items={c.business.areas} />
      </Section>

      <Section title={s.research}>
        <div className="grid gap-6 sm:grid-cols-2">
          {c.research.map((g) => (
            <div key={g.title} className="min-w-0">
              <h3 className="font-semibold">{g.title}</h3>
              <div className="mt-2"><List items={g.items} /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title={s.lines}><List items={c.lines} /></Section>

      <Section title={s.models}>
        <p>{c.models.intro}</p>
        <List items={c.models.items} />
        <p>{c.models.phasesLabel}</p>
        <ol className="list-decimal space-y-1 pl-6 sm:columns-2">{c.models.phases.map((x) => <li key={x}>{x}</li>)}</ol>
        <p>{c.models.domains}</p>
      </Section>

      <Section title={s.output}>
        <ul className="space-y-4">
          <li className="font-serif">{c.output.interpersonal}</li>
          <li>
            <Link to={r.som} className="link font-serif">{SOM.title}</Link>
            <p className="text-sm">{c.output.som}</p>
            <p className="text-sm break-words">DOI: <a href={SOM.doiUrl} {...ext}>{SOM.doiUrl}</a> · {c.output.zenodo}: <a href={SOM.zenodoUrl} {...ext}>{SOM.zenodoUrl}</a></p>
          </li>
          <li>
            <Link to={r.book} className="link font-serif italic">{BOOK.title}</Link>
            <p className="text-sm">{c.output.book}</p>
            <p className="text-sm break-words">DOI: <a href={BOOK.doiUrl} {...ext}>{BOOK.doiUrl}</a> · {c.output.zenodo}: <a href={BOOK.zenodoUrl} {...ext}>{BOOK.zenodoUrl}</a></p>
          </li>
        </ul>
      </Section>

      <Section title={s.ids}>
        <ul className="space-y-1 break-words">
          <li>ORCID: <a href={ORCID_URL} {...ext} rel="me noopener noreferrer">{ORCID_URL}</a></li>
          <li>Google Scholar: <a href={SCHOLAR_URL} {...ext} rel="me noopener noreferrer">{SCHOLAR_URL}</a></li>
          <li>{c.siteLabel}: <a href={SITE_ORIGIN} className="link">{SITE_ORIGIN}</a></li>
        </ul>
      </Section>
    </SiteShell>
  );
}
