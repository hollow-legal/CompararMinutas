import { describe, it, expect } from "vitest";
import { compareTexts } from "@/lib/differ";

describe("compareTexts", () => {
  it("returns zero diffs for identical texts", () => {
    const result = compareTexts("hello\nworld", "hello\nworld");
    expect(result.added).toBe(0);
    expect(result.removed).toBe(0);
    expect(result.unchanged).toBe(2);
    expect(result.hunks).toHaveLength(0);
  });

  it("detects added lines", () => {
    const result = compareTexts("linha1", "linha1\nlinha2");
    expect(result.added).toBe(1);
    expect(result.removed).toBe(0);
    expect(result.hunks).toHaveLength(1);
    expect(result.hunks[0].lines[0].type).toBe("added");
    expect(result.hunks[0].lines[0].content).toBe("linha2");
  });

  it("detects removed lines", () => {
    const result = compareTexts("linha1\nlinha2", "linha1");
    expect(result.added).toBe(0);
    expect(result.removed).toBe(1);
    expect(result.hunks[0].lines[0].type).toBe("removed");
    expect(result.hunks[0].lines[0].content).toBe("linha2");
  });

  it("detects changed lines as remove + add", () => {
    const result = compareTexts("antigo", "novo");
    expect(result.removed).toBe(1);
    expect(result.added).toBe(1);
    expect(result.hunks).toHaveLength(1);
  });

  it("handles empty texts", () => {
    const result = compareTexts("", "");
    expect(result.added).toBe(0);
    expect(result.removed).toBe(0);
    expect(result.unchanged).toBe(0);
  });

  it("handles completely different texts", () => {
    const result = compareTexts("aaa", "bbb");
    expect(result.added).toBe(1);
    expect(result.removed).toBe(1);
  });
});
