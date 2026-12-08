import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { counterpart, type Lang } from "@/lib/i18n";
import { AUTHOR, ORCID_URL, SCHOLAR_URL } from "@/lib/works";

const T = {
  es: { skip: "Saltar al contenido", home: "Inicio", pubs: "Publicaciones", cv: "Currículum", nav: "Principal",
    footer: "Página de descubrimiento mantenida por el autor. Los registros canónicos y los DOI pertenecen a",
    homeTo: "/", pubsTo: "/publicaciones", cvTo: "/curriculum" },
  en: { skip: "Skip to content", home: "Home", pubs: "Publications", cv: "CV", nav: "Main",
    footer: "Author-maintained discovery page. Canonical records and DOIs belong to",
    homeTo: "/en", pubsTo: "/en/publications", cvTo: "/en/cv" },
} as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname }).replace(/\/$/, "") || "/";
  const { lang, other } = counterpart(path);
  const t = T[lang as Lang];
  return (
    <div className="min-h-screen flex flex-col" lang={lang}>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-card">{t.skip}</a>
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-5 flex flex-wrap items-center justify-between gap-3">
          <Link to={t.homeTo} className="flex items-center gap-3 min-w-0">
            <Logo className="h-11 w-11 shrink-0" />
            <span className="leading-tight text-foreground">
              <span className="block text-[0.7rem] tracking-[0.2em] font-semibold">GABRIEL BERNARDO</span>
              <span className="block text-[0.7rem] tracking-[0.2em] font-semibold">EMMI RODRÍGUEZ</span>
            </span>
          </Link>
          <nav aria-label={t.nav} className="flex flex-wrap gap-x-5 gap-y-2 text-sm items-center">
            <Link to={t.homeTo} className="nav-link" activeOptions={{ exact: true }}>{t.home}</Link>
            <Link to={t.pubsTo} className="nav-link">{t.pubs}</Link>
            <Link to={t.cvTo} className="nav-link">{t.cv}</Link>
            <a href={ORCID_URL} className="nav-link" rel="me">ORCID</a>
            <a href={SCHOLAR_URL} className="nav-link" rel="me">Google Scholar</a>
            <span className="text-muted-foreground" aria-label={lang === "es" ? "Idioma" : "Language"}>
              {lang === "es" ? <strong>ES</strong> : <a href={other} hrefLang="es" lang="es" className="nav-link">ES</a>}
              {" | "}
              {lang === "en" ? <strong>EN</strong> : <a href={other} hrefLang="en" lang="en" className="nav-link">EN</a>}
            </span>
          </nav>
        </div>
      </header>
      <main id="contenido" className="flex-1 mx-auto w-full max-w-3xl px-5 py-12">{children}</main>
      <footer className="border-t border-border text-sm text-muted-foreground">
        <div className="mx-auto max-w-3xl px-5 py-6 space-y-2">
          <p>{t.footer} <a className="link" href="https://zenodo.org">Zenodo</a>.</p>
          <p>
            {AUTHOR} · <a className="link" href={ORCID_URL}>ORCID {ORCID_URL.split("/").pop()}</a>
            {" · "}
            <a className="link" href={SCHOLAR_URL} rel="me">Google Scholar</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 py-2 border-b border-border text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}
