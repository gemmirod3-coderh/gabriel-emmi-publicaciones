import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { getRequestOrigin } from "@/lib/origin.functions";
import { AUTHOR, BOOK, ORCID_URL, SCHOLAR_URL, SOM } from "@/lib/works";

const TITLE = "Gabriel Bernardo Emmi Rodriguez — Investigador independiente";
const DESC =
  "Investigador independiente; trabajos sobre infraestructuras digitales adaptativas, configuración del contexto de referencia, comparación social y psicología del comportamiento.";

export const Route = createFileRoute("/")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => {
    const url = `${loaderData?.origin ?? ""}/`;
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: AUTHOR,
            description: DESC,
            url,
            sameAs: [ORCID_URL, SCHOLAR_URL],
            identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: "0009-0007-4586-6325" },
          }),
        },
      ],
    };
  },
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <p className="eyebrow">Perfil de investigador</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-semibold">{AUTHOR}</h1>
      <p className="mt-6 text-lg text-foreground/90">{DESC}</p>
      <p className="mt-4">
        ORCID:{" "}
        <a className="link" href={ORCID_URL} rel="me">
          {ORCID_URL}
        </a>
      </p>
      <p className="mt-2">
        Google Scholar:{" "}
        <a className="link" href={SCHOLAR_URL} rel="me">
          {SCHOLAR_URL}
        </a>
      </p>

      <h2 className="mt-14 text-2xl font-semibold">Trabajos</h2>
      <ul className="mt-6 space-y-8">
        <li>
          <p className="eyebrow">Working paper · Trabajo teórico · 2026</p>
          <h3 className="mt-2 text-xl">
            <Link to="/sesgo-del-observador-modelado" className="link">
              {SOM.title}
            </Link>
          </h3>
        </li>
        <li>
          <p className="eyebrow">Libro · 2026</p>
          <h3 className="mt-2 text-xl">
            <Link to="/libro-por-que-me-siento-asi" className="link">
              {BOOK.title}
            </Link>
          </h3>
        </li>
      </ul>
      <p className="mt-10">
        <Link to="/publicaciones" className="btn-outline">Ver todas las publicaciones</Link>
      </p>
    </SiteShell>
  );
}
