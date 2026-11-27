import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CV } from "@/lib/cv";
import { abs, type Lang } from "@/lib/i18n";
import { AUTHOR, BOOK, ORCID_ID, ORCID_URL, SCHOLAR_URL, SOM } from "@/lib/works";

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
      knowsAbout: c.research,
      sameAs: [ORCID_URL, SCHOLAR_URL],
      identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: ORCID_ID },
    },
  });
}

const L = {
  es: { h1: "Currículum académico", profile: "Perfil", edu: "Formación declarada", pro: "Experiencia y especialización profesional",
    res: "Líneas de investigación", out: "Producción intelectual", ids: "Identificadores",
    note: "Instituciones y años de formación no se consignan por no estar documentados aquí.",
    som: "Working paper teórico (v3.0, 2026). Sin datos empíricos propios; sin revisión por pares.",
    book: "Libro (v0.1, 2026).", somTo: "/sesgo-del-observador-modelado", bookTo: "/libro-por-que-me-siento-asi" },
  en: { h1: "Academic CV", profile: "Profile", edu: "Declared training", pro: "Professional experience and specialization",
    res: "Research interests", out: "Intellectual output", ids: "Identifiers",
    note: "Institutions and years of study are not listed because they are not documented here.",
    som: "Theoretical working paper (v3.0, 2026). No original empirical data; not peer reviewed.",
    book: "Book in Spanish (v0.1, 2026).", somTo: "/en/research/modeled-observer-bias", bookTo: "/en/book/why-do-i-feel-this-way" },
} as const;

export function CvPage({ lang }: { lang: Lang }) {
  const c = CV[lang];
  const t = L[lang];
  return (
    <SiteShell>
      <h1 className="text-4xl font-semibold">{t.h1}</h1>
      <p className="mt-2 font-serif text-xl">{AUTHOR}</p>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.profile}</h2><p className="mt-3">{c.profile}</p></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.edu}</h2>
        <ul className="mt-3 list-disc pl-5 space-y-1">{c.education.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="mt-2 text-sm text-muted-foreground">{t.note}</p></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.pro}</h2>
        <ul className="mt-3 list-disc pl-5 space-y-1">{c.professional.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.res}</h2>
        <ul className="mt-3 list-disc pl-5 space-y-1">{c.research.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.out}</h2>
        <ul className="mt-3 space-y-4">
          <li><Link to={t.somTo} className="link font-serif">{SOM.title}</Link><p className="text-sm">{t.som} DOI: <a className="link" href={SOM.doiUrl}>{SOM.doi}</a></p></li>
          <li><Link to={t.bookTo} className="link font-serif italic">{BOOK.title}</Link><p className="text-sm">{t.book} DOI: <a className="link" href={BOOK.doiUrl}>{BOOK.doi}</a></p></li>
        </ul></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">{t.ids}</h2>
        <p className="mt-3">ORCID: <a className="link" href={ORCID_URL} rel="me">{ORCID_URL}</a></p>
        <p className="mt-1">Google Scholar: <a className="link" href={SCHOLAR_URL} rel="me">{SCHOLAR_URL}</a></p></section>
    </SiteShell>
  );
}
