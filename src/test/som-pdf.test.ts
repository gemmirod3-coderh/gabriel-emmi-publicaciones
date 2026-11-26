// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { streamSomPdf } from "@/lib/som-pdf.server";

afterEach(() => vi.unstubAllGlobals());

describe("Public SOM PDF", () => {
  it("streams unchanged version-3 bytes with PDF headers and public caching", async () => {
    const bytes = new TextEncoder().encode("%PDF-1.7\nunchanged test bytes");
    const fetchSource = vi.fn().mockResolvedValue(new Response(bytes, {
      headers: { "Content-Type": "application/octet-stream", "Content-Length": String(bytes.length), "Set-Cookie": "upstream-only=value" },
    }));
    vi.stubGlobal("fetch", fetchSource);
    const response = await streamSomPdf();
    expect(fetchSource.mock.calls[0]?.[0]).toBe("https://zenodo.org/api/records/23695153/files/SOM_Sesgo_del_Observador_Modelado_v3.pdf/content");
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/pdf");
    expect(response.headers.get("Content-Length")).toBe(String(bytes.length));
    expect(response.headers.get("Content-Disposition")).toBe('inline; filename="SOM_Sesgo_del_Observador_Modelado_v3.pdf"');
    expect(response.headers.get("Cache-Control")).toBe("public, max-age=3600, s-maxage=86400");
    expect(response.headers.has("Set-Cookie")).toBe(false);
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
  });

  it("handles upstream HTTP errors without redirecting or returning HTML", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("upstream failure", { status: 503 })));
    const response = await streamSomPdf();
    expect(response.status).toBe(502);
    expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(response.headers.has("Location")).toBe(false);
  });

  it("rejects an HTML wrapper even when upstream reports success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<html>Not a PDF</html>")));
    expect((await streamSomPdf()).status).toBe(502);
  });

  it("handles network failures cleanly", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("network error")));
    expect((await streamSomPdf()).status).toBe(502);
  });

  it("handles upstream timeouts cleanly", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("timeout", "TimeoutError")));
    expect((await streamSomPdf()).status).toBe(504);
  });

  it("does not preserve compressed content length after decoding", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("%PDF-1.7\n", {
      headers: { "Content-Encoding": "gzip", "Content-Length": "30" },
    })));
    expect((await streamSomPdf()).headers.has("Content-Length")).toBe(false);
  });
});