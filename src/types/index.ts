export type DiffLineType = "added" | "removed" | "unchanged";

export interface DiffLine {
  type: DiffLineType;
  content: string;
  lineNumberA?: number;
  lineNumberB?: number;
}

export interface DiffHunk {
  lines: DiffLine[];
}

export interface DiffResult {
  added: number;
  removed: number;
  unchanged: number;
  hunks: DiffHunk[];
}

export interface ParsedDocument {
  text: string;
  filename: string;
  mimeType: string;
}

export interface CompareResponse {
  docA: ParsedDocument;
  docB: ParsedDocument;
  diff: DiffResult;
}

export interface CompareError {
  error: string;
  details?: string;
}
