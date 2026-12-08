import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/som-v3.pdf")({
  server: {
    handlers: {
      GET: async () => {
        const { streamSomPdf } = await import("@/lib/som-pdf.server");
        return streamSomPdf();
      },
    },
  },
});