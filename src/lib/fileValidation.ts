import { isSupportedMimeType } from "./parsers";

const MAX_FILE_SIZE = parseInt(
  process.env.MAX_FILE_SIZE ?? String(20 * 1024 * 1024)
);

export interface ValidationError {
  field: string;
  message: string;
}

export function validateFile(
  filename: string,
  mimeType: string,
  size: number
): ValidationError | null {
  if (!isSupportedMimeType(mimeType)) {
    return {
      field: filename,
      message: `Tipo de arquivo não suportado: "${mimeType}". Use PDF, DOCX ou TXT.`,
    };
  }

  if (size > MAX_FILE_SIZE) {
    const maxMb = (MAX_FILE_SIZE / 1024 / 1024).toFixed(0);
    return {
      field: filename,
      message: `Arquivo muito grande. Tamanho máximo: ${maxMb}MB.`,
    };
  }

  return null;
}
