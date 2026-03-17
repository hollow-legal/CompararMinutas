import { describe, it, expect } from "vitest";
import { validateFile } from "@/lib/fileValidation";

describe("validateFile", () => {
  it("returns null for valid PDF file", () => {
    const result = validateFile("doc.pdf", "application/pdf", 1024);
    expect(result).toBeNull();
  });

  it("returns null for valid TXT file", () => {
    const result = validateFile("doc.txt", "text/plain", 512);
    expect(result).toBeNull();
  });

  it("returns error for unsupported MIME type", () => {
    const result = validateFile("image.png", "image/png", 1024);
    expect(result).not.toBeNull();
    expect(result?.message).toContain("não suportado");
  });

  it("returns error for files exceeding max size", () => {
    const oversized = 21 * 1024 * 1024; // 21MB
    const result = validateFile("big.pdf", "application/pdf", oversized);
    expect(result).not.toBeNull();
    expect(result?.message).toContain("grande");
  });
});
