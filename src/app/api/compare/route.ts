import { NextRequest, NextResponse } from "next/server";
import { parseDocument } from "@/lib/parsers";
import { compareTexts } from "@/lib/differ";
import { validateFile } from "@/lib/fileValidation";
import type { CompareResponse, CompareError } from "@/types";

export const maxDuration = 60;

async function readFileFromFormData(
  file: File
): Promise<{ buffer: Buffer; filename: string; mimeType: string; size: number }> {
  const arrayBuffer = await file.arrayBuffer();
  return {
    buffer: Buffer.from(arrayBuffer),
    filename: file.name,
    mimeType: file.type,
    size: file.size,
  };
}

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json<CompareError>(
      { error: "Falha ao processar o formulário. Verifique o envio dos arquivos." },
      { status: 400 }
    );
  }

  const fileAEntry = formData.get("fileA");
  const fileBEntry = formData.get("fileB");

  if (!(fileAEntry instanceof File) || !(fileBEntry instanceof File)) {
    return NextResponse.json<CompareError>(
      { error: "Dois arquivos são obrigatórios: fileA e fileB." },
      { status: 400 }
    );
  }

  const fileA = await readFileFromFormData(fileAEntry);
  const fileB = await readFileFromFormData(fileBEntry);

  // Validate both files
  const errorA = validateFile(fileA.filename, fileA.mimeType, fileA.size);
  if (errorA) {
    return NextResponse.json<CompareError>(
      { error: errorA.message, details: `Arquivo A: ${errorA.field}` },
      { status: 422 }
    );
  }

  const errorB = validateFile(fileB.filename, fileB.mimeType, fileB.size);
  if (errorB) {
    return NextResponse.json<CompareError>(
      { error: errorB.message, details: `Arquivo B: ${errorB.field}` },
      { status: 422 }
    );
  }

  // Parse both documents
  let textA: string;
  let textB: string;
  try {
    [textA, textB] = await Promise.all([
      parseDocument(fileA.buffer, fileA.mimeType),
      parseDocument(fileB.buffer, fileB.mimeType),
    ]);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json<CompareError>(
      { error: "Falha ao extrair texto dos arquivos.", details: message },
      { status: 500 }
    );
  }

  // Compare
  const diff = compareTexts(textA, textB);

  const response: CompareResponse = {
    docA: { text: textA, filename: fileA.filename, mimeType: fileA.mimeType },
    docB: { text: textB, filename: fileB.filename, mimeType: fileB.mimeType },
    diff,
  };

  return NextResponse.json(response);
}
