"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DiffViewer from "@/components/DiffViewer";
import DiffStats from "@/components/DiffStats";
import type { CompareResponse } from "@/types";

export default function ComparePage() {
  const [result, setResult] = useState<CompareResponse | null>(null);
  const router = useRouter();

  useEffect(() => {
    const stored = sessionStorage.getItem("compareResult");
    if (!stored) {
      router.replace("/");
      return;
    }
    try {
      setResult(JSON.parse(stored));
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!result) {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="text-gray-500">Carregando resultado...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Resultado da Comparação</h1>
        <button
          onClick={() => router.push("/")}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Nova comparação
        </button>
      </div>

      <DiffStats
        diff={result.diff}
        filenameA={result.docA.filename}
        filenameB={result.docB.filename}
      />

      <DiffViewer diff={result.diff} />
    </div>
  );
}
