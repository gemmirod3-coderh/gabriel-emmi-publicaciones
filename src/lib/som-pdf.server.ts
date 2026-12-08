import { SOM } from "./works";

function unavailable(status = 502) {
  return new Response("El PDF no está disponible temporalmente. Inténtelo de nuevo más tarde.", {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "60",
    },
  });
}

// Fixed public source: callers cannot turn this into an arbitrary URL proxy.
export async function streamSomPdf(): Promise<Response> {
  try {
    const upstream = await fetch(SOM.upstreamPdfUrl, {
      headers: { Accept: "application/pdf, application/octet-stream;q=0.9, */*;q=0.8", "Accept-Encoding": "identity" },
      signal: AbortSignal.timeout(30_000),
      redirect: "follow",
    });
    if (upstream.status !== 200 || !upstream.body) {
      await upstream.body?.cancel();
      return unavailable();
    }

    // Zenodo serves application/octet-stream; verify PDF bytes before labelling them.
    const reader = upstream.body.getReader();
    const prefix: Uint8Array[] = [];
    let size = 0;
    while (size < 5) {
      const chunk = await reader.read();
      if (chunk.done) break;
      prefix.push(chunk.value);
      size += chunk.value.byteLength;
    }
    const signature = new Uint8Array(size);
    let offset = 0;
    for (const chunk of prefix) {
      signature.set(chunk, offset);
      offset += chunk.byteLength;
    }
    if (new TextDecoder().decode(signature.subarray(0, 5)) !== "%PDF-") {
      await reader.cancel();
      return unavailable();
    }

    const headers = new Headers({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="SOM_Sesgo_del_Observador_Modelado_v3.pdf"',
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Content-Type-Options": "nosniff",
    });
    // A decoded response no longer has the compressed upstream byte length.
    const length = upstream.headers.get("content-length");
    if (length && /^\d+$/.test(length) && !upstream.headers.has("content-encoding")) {
      headers.set("Content-Length", length);
    }
    for (const name of ["etag", "last-modified"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }

    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of prefix) controller.enqueue(chunk);
      },
      async pull(controller) {
        try {
          const chunk = await reader.read();
          if (chunk.done) controller.close();
          else controller.enqueue(chunk.value);
        } catch (error) {
          controller.error(error);
        }
      },
      cancel(reason) {
        return reader.cancel(reason);
      },
    });
    return new Response(body, { headers });
  } catch (error) {
    return unavailable(error instanceof DOMException && error.name === "TimeoutError" ? 504 : 502);
  }
}