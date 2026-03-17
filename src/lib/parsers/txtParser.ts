import iconv from "iconv-lite";

export async function parseTxt(buffer: Buffer): Promise<string> {
  // Try UTF-8 first; fall back to latin1 if it fails
  try {
    const text = buffer.toString("utf-8");
    // Validate that it decoded correctly (no replacement characters)
    if (!text.includes("\uFFFD")) {
      return text;
    }
  } catch {
    // fall through to iconv
  }

  return iconv.decode(buffer, "latin1");
}
