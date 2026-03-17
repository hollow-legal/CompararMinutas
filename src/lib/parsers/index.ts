import { parseTxt } from "./txtParser";
import { parsePdf } from "./pdfParser";
import { parseDocx } from "./docxParser";

const SUPPORTED_MIME_TYPES: Record<string, (buf: Buffer) => Promise<string>> = {
  "text/plain": parseTxt,
  "application/pdf": parsePdf,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": parseDocx,
  "application/msword": parseDocx,
};

export function isSupportedMimeType(mimeType: string): boolean {
  return mimeType in SUPPORTED_MIME_TYPES;
}

export async function parseDocument(
  buffer: Buffer,
  mimeType: string
): Promise<string> {
  const parser = SUPPORTED_MIME_TYPES[mimeType];
  if (!parser) {
    throw new Error(
      `Unsupported file type: ${mimeType}. Supported types: PDF, DOCX, TXT.`
    );
  }
  return parser(buffer);
}
