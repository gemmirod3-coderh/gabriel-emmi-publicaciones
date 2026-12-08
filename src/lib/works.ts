export const AUTHOR = "Gabriel Bernardo Emmi Rodríguez";
export const ORCID_ID = "0009-0007-4586-6325";
export const ORCID_URL = `https://orcid.org/${ORCID_ID}`;
export const SCHOLAR_URL = "https://scholar.google.com/citations?user=M5YNrVwAAAAJ&hl=es";
export const SITE_ORIGIN = "https://gabriel-emmi-publicaciones.lovable.app";
export const SITE_NAME = "Gabriel Bernardo Emmi Rodríguez — Publicaciones";

export const SOM = {
  path: "/sesgo-del-observador-modelado",
  fulltextPath: "/som-v3.pdf",
  title:
    "Sesgo del Observador Modelado (SOM): Configuración adaptativa del contexto de referencia mediante infraestructuras digitales de selección, personalización, generación y mediación",
  shortTitle: "Sesgo del Observador Modelado (SOM)",
  version: "3.0",
  date: "2026-10-27",
  type: "Working paper",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  doi: "10.5281/zenodo.23695153",
  doiUrl: "https://doi.org/10.5281/zenodo.23695153",
  conceptDoiUrl: "https://doi.org/10.5281/zenodo.22902725",
  zenodoUrl: "https://zenodo.org/records/23695153",
  pdfUrl: "https://zenodo.org/api/records/23695153/files/SOM_Sesgo_del_Observador_Modelado_v3.pdf/content",
  upstreamPdfUrl:
    "https://zenodo.org/api/records/23695153/files/SOM_Sesgo_del_Observador_Modelado_v3.pdf/content",
  earlier: [
    { label: "Versión 1", url: "https://doi.org/10.5281/zenodo.22902726" },
    { label: "Versión 2", url: "https://doi.org/10.5281/zenodo.23002548" },
  ],
  keywords: [
    "Modeled Observer Bias",
    "reference-context distribution",
    "adaptive selection",
    "prevalence estimation",
    "social comparison",
    "algorithmic feedback",
  ],
  abstractEn:
    "Adaptive digital infrastructures configure the references people encounter when evaluating their personal and social reality. Modeled Observer Bias (SOM, from the Spanish “Sesgo del Observador Modelado”) is a theoretical framework for studying this process. Its central unit is the experienced reference-context distribution, not merely the items selected or delivered. SOM links observer modeling (M), selection (S), experienced context (C), perceived availability (P), actively used references (A), and evaluative outcomes (Y); its full temporal formulation also includes feedback from the observer to later model updates. A foundational distributional prediction is that a truthful but overrepresentative stream will raise estimated prevalence relative to a justified representative benchmark. This effect is consistent with established contextual-judgment mechanisms and is not, by itself, claimed as the distinctive test of SOM. The architecture-level prediction is that an M-informed policy will improve out-of-sample prediction of observer-specific C beyond models based on global popularity, item features, stable preferences, and self-selection, and will outperform a decoupled condition that preserves the modeling procedure but breaks the correspondence with the observer; in the recursive formulation, response-informed updates of M should improve prediction of later C beyond frozen-model and generic-feedback baselines. The pathway from C through P and A to Y is specified as a testable proposition, not as an established empirical result. Self-evaluation and persistence remain separate, domain-specific outcomes. This theoretical work reports no original empirical data; its comparison of the relevant literature is focused rather than systematic. It specifies counterfactual baselines, rival-model comparisons, and falsification criteria.",
  resumenEs:
    "Las infraestructuras digitales adaptativas configuran las referencias que las personas encuentran al evaluar su realidad personal y social. El Sesgo del Observador Modelado (SOM) es un marco teórico para estudiar este proceso. Su unidad central es la distribución del contexto de referencia experimentado, no solo los elementos seleccionados o entregados. SOM conecta el modelado del observador (M), la selección (S), el contexto experimentado (C), la disponibilidad percibida (P), las referencias utilizadas (A) y los resultados evaluativos (Y), e incorpora retroalimentación del observador en actualizaciones posteriores del modelo.",
} as const;

export const BOOK = {
  path: "/libro-por-que-me-siento-asi",
  title: "¿Por qué me siento así si mi vida está bien?",
  version: "0.1",
  date: "2026-10-16",
  type: "Libro",
  license: "CC BY-NC-ND 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
  doi: "10.5281/zenodo.23343166",
  doiUrl: "https://doi.org/10.5281/zenodo.23343166",
  conceptDoiUrl: "https://doi.org/10.5281/zenodo.23343165",
  zenodoUrl: "https://zenodo.org/records/23343166",
  pdfUrl:
    "https://zenodo.org/records/23343166/files/por%20qu%C3%A9%20me%20siento%20as%C3%AD%20si%20mi%20vida%20est%C3%A1%20bien%20edici%C3%B3n%20gratuita%2001pdf%20(1).pdf?download=1",
} as const;

export const PAGES = ["/", SOM.path, BOOK.path, "/publicaciones", "/curriculum"];
