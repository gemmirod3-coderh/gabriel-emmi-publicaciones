// @vitest-environment node
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pdf = readFileSync(new URL("../../public/som-v3.pdf", import.meta.url));

describe("Static public SOM v3 PDF", () => {
  it("preserves the exact official 717,780-byte binary", () => {
    expect(pdf.byteLength).toBe(717780);
    expect(createHash("sha256").update(pdf).digest("hex"))
      .toBe("06f3c2e1331be60cc07c64c54ca87d5040c68825d009252b72a70d3bc3dbca36");
  });

  it("retains PDF 1.7 format", () => {
    expect(pdf.subarray(0, 8).toString("ascii")).toBe("%PDF-1.7");
  });

  it("has no colliding root runtime proxy or obsolete streaming helper", () => {
    expect(existsSync(new URL("../routes/som-v3[.]pdf.ts", import.meta.url))).toBe(false);
    expect(existsSync(new URL("../lib/som-pdf.server.ts", import.meta.url))).toBe(false);
  });
});
