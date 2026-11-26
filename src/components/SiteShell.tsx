import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AUTHOR, ORCID_URL, SCHOLAR_URL } from "@/lib/works";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-card">
        Saltar al contenido
      </a>
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-5 flex flex-wrap items-baseline justify-between gap-3">
          <Link to="/" className="font-serif text-lg font-semibold text-foreground">
            {AUTHOR}
          </Link>
          <nav aria-label="Principal" className="flex gap-5 text-sm">
            <Link to="/" className="nav-link" activeOptions={{ exact: true }}>Inicio</Link>
            <Link to="/publicaciones" className="nav-link">Publicaciones</Link>
            <a href={ORCID_URL} className="nav-link" rel="me">ORCID</a>
            <a href={SCHOLAR_URL} className="nav-link" rel="me">Google Scholar</a>
          </nav>
        </div>
      </header>
      <main id="contenido" className="flex-1 mx-auto w-full max-w-3xl px-5 py-12">
        {children}
      </main>
      <footer className="border-t border-border text-sm text-muted-foreground">
        <div className="mx-auto max-w-3xl px-5 py-6 space-y-2">
          <p>
            Página de descubrimiento mantenida por el autor. Los registros canónicos y los DOI
            pertenecen a <a className="link" href="https://zenodo.org">Zenodo</a>.
          </p>
          <p>
            <a className="link" href={ORCID_URL}>ORCID {ORCID_URL.split("/").pop()}</a>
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
    <div className="grid grid-cols-[9rem_1fr] gap-3 py-2 border-b border-border text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}
