"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FileDropZone from "./FileDropZone";
import type { CompareResponse, CompareError } from "@/types";

export default function UploadForm() {
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fileA || !fileB) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("fileA", fileA);
      formData.append("fileB", fileB);

      const res = await fetch("/api/compare", {
        method: "POST",
        body: formData,
      });

      const data: CompareResponse | CompareError = await res.json();

      if (!res.ok) {
        const err = data as CompareError;
        setError(err.error + (err.details ? ` (${err.details})` : ""));
        return;
      }

      sessionStorage.setItem("compareResult", JSON.stringify(data));
      router.push("/compare");
    } catch {
      setError("Erro de rede. Verifique sua conexão e tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  const canSubmit = fileA !== null && fileB !== null && !loading;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FileDropZone label="Documento A (Original)" file={fileA} onFileChange={setFileA} />
        <FileDropZone label="Documento B (Revisado)" file={fileB} onFileChange={setFileB} />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className={`
          w-full py-3 rounded-xl font-semibold text-white transition-colors
          ${canSubmit
            ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
            : "bg-gray-300 cursor-not-allowed"
          }
        `}
      >
        {loading ? "Comparando..." : "Comparar Documentos"}
      </button>
    </form>
  );
}
