# Gabriel Emmi Publicaciones

Create and publish-ready build a polished, fast, accessible, fully public academic publications website for the independent researcher Gabriel Bernardo Emmi Rodríguez (ORCID 0009-0007-4586-6325), based in Mar del Plata, Argentina. The main purpose is durable scholarly discoverability and a clean public bibliography. Use Spanish as the primary interface language, with English abstracts where provided. Use a restrained academic visual design, strong typography, excellent mobile layout, and plain HTML content that search crawlers can read without JavaScript.

IMPORTANT: Do not invent institutions, journals, peer review, citations, empirical results, affiliations, or awards. Clearly identify SOM as a theoretical working paper, not a peer-reviewed journal article. Keep Zenodo as the canonical record and DOI authority. The site is an additional author-maintained discovery page, not a replacement repository.

Create these pages:
1) Home / researcher profile with exact name, ORCID link https://orcid.org/0009-0007-4586-6325, short factual description "Investigador independiente; trabajos sobre infraestructuras digitales adaptativas, configuración del contexto de referencia, comparación social y psicología del comportamiento." Link to both works and ORCID.
2) Dedicated SOM working-paper page. Exact title: "Sesgo del Observador Modelado (SOM): Configuración adaptativa del contexto de referencia mediante infraestructuras digitales de selección, personalización, generación y mediación". Version 3.0; published 2026-10-27; author Gabriel Bernardo Emmi Rodríguez; ORCID 0009-0007-4586-6325; resource type Working paper; license CC BY 4.0. Version DOI https://doi.org/10.5281/zenodo.23695153. Concept DOI https://doi.org/10.5281/zenodo.22902725. Canonical Zenodo record https://zenodo.org/records/23695153. Earlier versions: v1 https://doi.org/10.5281/zenodo.22902726; v2 https://doi.org/10.5281/zenodo.23002548. The PDF is openly downloadable from this verified direct URL: https://zenodo.org/records/23695153/files/SOM_Sesgo_del_Observador_Modelado_v3.pdf?download=1 . Provide visible buttons/links labelled "Descargar PDF" and "Registro oficial en Zenodo". Include the following English abstract verbatim: "Adaptive digital infrastructures configure the references people encounter when evaluating their personal and social reality. Modeled Observer Bias (SOM, from the Spanish “Sesgo del Observador Modelado”) is a theoretical framework for studying this process. Its central unit is the experienced reference-context distribution, not merely the items selected or delivered. SOM links observer modeling (M), selection (S), experienced context (C), perceived availability (P), actively used references (A), and evaluative outcomes (Y); its full temporal formulation also includes feedback from the observer to later model updates. A foundational distributional prediction is that a truthful but overrepresentative stream will raise estimated prevalence relative to a justified representative benchmark. This effect is consistent with established contextual-judgment mechanisms and is not, by itself, claimed as the distinctive test of SOM. The architecture-level prediction is that an M-informed policy will improve out-of-sample prediction of observer-specific C beyond models based on global popularity, item features, stable preferences, and self-selection, and will outperform a decoupled condition that preserves the modeling procedure but breaks the correspondence with the observer; in the recursive formulation, response-informed updates of M should improve prediction of later C beyond frozen-model and generic-feedback baselines. The pathway from C through P and A to Y is specified as a testable proposition, not as an established empirical result. Self-evaluation and persistence remain separate, domain-specific outcomes. This theoretical work reports no original empirical data; its comparison of the relevant literature is focused rather than systematic. It specifies counterfactual baselines, rival-model comparisons, and falsification criteria." Include Spanish resumen only as a note that Spanish abstract is available in official Zenodo record, or use its summary from public metadata: "Las infraestructuras digitales adaptativas configuran las referencias que las personas encuentran al evaluar su realidad personal y social. El Sesgo del Observador Modelado (SOM) es un marco teórico para estudiar este proceso. Su unidad central es la distribución del contexto de referencia experimentado, no solo los elementos seleccionados o entregados. SOM conecta el modelado del observador (M), la selección (S), el contexto experimentado (C), la disponibilidad percibida (P), las referencias utilizadas (A) y los resultados evaluativos (Y), e incorpora retroalimentación del observador en actualizaciones posteriores del modelo." Keywords: Modeled Observer Bias; reference-context distribution; adaptive selection; prevalence estimation; social comparison; algorithmic feedback. State "Trabajo teórico; no presenta datos empíricos originales".
3) Separate book page. Exact title "¿Por qué me siento así si mi vida está bien?". Author normalized on this author site as Gabriel Bernardo Emmi Rodríguez (the Zenodo record currently omits the accent in Rodriguez; do not alter or claim that Zenodo has been corrected). Date 2026-10-16; type Book; version 0.1; DOI for this edition https://doi.org/10.5281/zenodo.23343166; concept DOI https://doi.org/10.5281/zenodo.23343165; official record https://zenodo.org/records/23343166. Verified PDF direct URL: https://zenodo.org/records/23343166/files/por%20qu%C3%A9%20me%20siento%20as%C3%AD%20si%20mi%20vida%20est%C3%A1%20bien%20edici%C3%B3n%20gratuita%2001pdf%20(1).pdf?download=1 . Provide a download link and Zenodo record link. License CC BY-NC-ND 4.0; clearly say redistribution non-commercial and unchanged, with attribution. Treat as a book, not an article; do not mark it as ScholarlyArticle or imply peer review.
4) A "Publicaciones" page listing these two works with distinct types and direct DOI/Zenodo links.

Technical SEO / scholarly metadata is essential:
- All pages indexable: no noindex or nofollow meta tags, no login wall, no client-only content; set title, descriptions, canonical URLs, open graph tags, robots index,follow, sitemap.xml and robots.txt.
- The SOM page must include citation metadata in the HTML head: citation_title, citation_author, citation_publication_date (2026/10/27), citation_online_date, citation_pdf_url (the direct Zenodo PDF link above), citation_doi, citation_abstract (full English abstract above), citation_keywords, citation_language=es, citation_fulltext_html_url (the SOM page canonical URL), citation_author_orcid if supported.
- Add JSON-LD ScholarlyArticle for the SOM working paper, with author Person name and sameAs ORCID, datePublished, inLanguage es, abstract, keywords, identifier DOI, isAccessibleForFree true, license CC BY 4.0, encoding PDF MediaObject pointing to the direct PDF URL, and page URL. Do not invent journal or publisher; publisher may be Zenodo.
- Book page uses JSON-LD Book schema, not ScholarlyArticle; include DOI, author, datePublished, inLanguage es, license, and PDF distribution URL.
- Ensure SEO metadata is server-rendered or included in static HTML output, not only set via client JS.
- Add sitemap entries for home, SOM page, book page, and bibliography page.
- Use descriptive internal links between the SOM and book pages and the ORCID profile.
- Do not state that Google Scholar indexing is guaranteed. Add no fake Google Scholar profile link.
- Make all PDF download buttons link directly to the verified Zenodo PDF source. Do not create duplicate files or altered PDFs.
- Build a clear, credible academic identity site.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://gabriel-emmi-publicaciones.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/71b0286d-83d8-4468-8a5a-a30c6502b8f6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
