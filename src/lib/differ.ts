import { diffLines, Change } from "diff";
import type { DiffResult, DiffHunk, DiffLine } from "@/types";

export interface DiffOptions {
  ignoreWhitespace?: boolean;
  ignoreBlankLines?: boolean;
}

function normalizeText(text: string, options: DiffOptions): string {
  let result = text;
  if (options.ignoreWhitespace) {
    result = result.replace(/[ \t]+/g, " ").replace(/[ \t]+$/gm, "");
  }
  if (options.ignoreBlankLines) {
    result = result.replace(/^\s*\n/gm, "");
  }
  return result;
}

function ensureTrailingNewline(text: string): string {
  return text.length > 0 && !text.endsWith("\n") ? text + "\n" : text;
}

export function compareTexts(
  textA: string,
  textB: string,
  options: DiffOptions = {}
): DiffResult {
  const normA = ensureTrailingNewline(normalizeText(textA, options));
  const normB = ensureTrailingNewline(normalizeText(textB, options));

  const changes: Change[] = diffLines(normA, normB, {
    ignoreWhitespace: options.ignoreWhitespace ?? false,
  });

  let added = 0;
  let removed = 0;
  let unchanged = 0;
  const hunks: DiffHunk[] = [];
  let currentHunk: DiffHunk | null = null;

  for (const change of changes) {
    const rawLines = change.value.split("\n");
    // diffLines includes a trailing empty string when the value ends with \n
    const lines = rawLines[rawLines.length - 1] === "" ? rawLines.slice(0, -1) : rawLines;

    const type: DiffLine["type"] = change.added
      ? "added"
      : change.removed
      ? "removed"
      : "unchanged";

    if (type !== "unchanged") {
      if (!currentHunk) {
        currentHunk = { lines: [] };
        hunks.push(currentHunk);
      }
    } else {
      currentHunk = null;
    }

    for (const line of lines) {
      const diffLine: DiffLine = { type, content: line };

      if (type === "added") {
        added++;
        if (currentHunk) currentHunk.lines.push(diffLine);
      } else if (type === "removed") {
        removed++;
        if (currentHunk) currentHunk.lines.push(diffLine);
      } else {
        unchanged++;
      }
    }
  }

  return { added, removed, unchanged, hunks };
}
