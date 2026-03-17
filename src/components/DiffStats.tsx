import type { DiffResult } from "@/types";

interface DiffStatsProps {
  diff: DiffResult;
  filenameA: string;
  filenameB: string;
}

export default function DiffStats({ diff, filenameA, filenameB }: DiffStatsProps) {
  const total = diff.added + diff.removed + diff.unchanged;
  const changePercent = total > 0 ? (((diff.added + diff.removed) / total) * 100).toFixed(1) : "0.0";

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumo da Comparação</h2>

      <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
        <div className="truncate">
          <span className="font-medium">Documento A:</span> {filenameA}
        </div>
        <div className="truncate">
          <span className="font-medium">Documento B:</span> {filenameB}
        </div>
      </div>

      <div className="flex gap-4 flex-wrap">
        <Stat label="Linhas adicionadas" value={diff.added} color="text-green-700 bg-green-50 border-green-200" />
        <Stat label="Linhas removidas" value={diff.removed} color="text-red-700 bg-red-50 border-red-200" />
        <Stat label="Linhas inalteradas" value={diff.unchanged} color="text-gray-600 bg-gray-50 border-gray-200" />
        <Stat label="Taxa de alteração" value={`${changePercent}%`} color="text-blue-700 bg-blue-50 border-blue-200" />
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className={`flex flex-col items-center rounded-lg border px-4 py-3 ${color}`}>
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-xs mt-1">{label}</span>
    </div>
  );
}
