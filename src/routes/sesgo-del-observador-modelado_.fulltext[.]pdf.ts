import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sesgo-del-observador-modelado_/fulltext.pdf")({
  server: {
    handlers: {
      GET: async () => {
        const { streamSomPdf } = await import("@/lib/som-pdf.server");
        return streamSomPdf();
      },
    },
  },
});