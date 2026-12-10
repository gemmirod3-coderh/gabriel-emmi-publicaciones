import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sesgo-del-observador-modelado_/fulltext.pdf")({
  server: {
    handlers: {
      // Preserve the legacy URL without fetching Zenodo at runtime.
      GET: () => new Response(null, {
        status: 308,
        headers: { Location: "/som-v3.pdf" },
      }),
    },
  },
});