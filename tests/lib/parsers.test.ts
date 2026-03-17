import { describe, it, expect } from "vitest";
import { isSupportedMimeType, parseDocument } from "@/lib/parsers";

describe("isSupportedMimeType", () => {
  it("accepts text/plain", () => {
    expect(isSupportedMimeType("text/plain")).toBe(true);
  });

  it("accepts application/pdf", () => {
    expect(isSupportedMimeType("application/pdf")).toBe(true);
  });

  it("accepts docx MIME type", () => {
    expect(
      isSupportedMimeType(
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      )
    ).toBe(true);
  });

  it("rejects unknown types", () => {
    expect(isSupportedMimeType("image/png")).toBe(false);
    expect(isSupportedMimeType("application/zip")).toBe(false);
  });
});

describe("parseDocument - TXT", () => {
  it("parses UTF-8 text", async () => {
    const content = "Linha 1\nLinha 2\nLinha 3";
    const buffer = Buffer.from(content, "utf-8");
    const result = await parseDocument(buffer, "text/plain");
    expect(result).toBe(content);
  });

  it("parses text with accents", async () => {
    const content = "Cláusula 1: O locatário pagará o aluguel.";
    const buffer = Buffer.from(content, "utf-8");
    const result = await parseDocument(buffer, "text/plain");
    expect(result).toContain("Cláusula");
  });

  it("throws for unsupported MIME type", async () => {
    const buffer = Buffer.from("data");
    await expect(parseDocument(buffer, "image/png")).rejects.toThrow(
      "Unsupported file type"
    );
  });
});
