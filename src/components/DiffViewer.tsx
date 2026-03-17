import type { DiffResult, DiffLine } from "@/types";

interface DiffViewerProps {
  diff: DiffResult;
}

export default function DiffViewer({ diff }: DiffViewerProps) {
  if (diff.hunks.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <p className="text-green-700 font-semibold text-lg">Os documentos são idênticos.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Diferenças encontradas</h2>
        <p className="text-sm text-gray-500 mt-1">
          {diff.hunks.length} trecho{diff.hunks.length !== 1 ? "s" : ""} modificado{diff.hunks.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="divide-y divide-gray-100">
        {diff.hunks.map((hunk, i) => (
          <div key={i} className="p-4">
            <p className="text-xs text-gray-400 font-mono mb-2">Trecho {i + 1}</p>
            <div className="font-mono text-sm rounded overflow-hidden">
              {hunk.lines.map((line, j) => (
                <DiffLineRow key={j} line={line} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiffLineRow({ line }: { line: DiffLine }) {
  const styles = {
    added: "bg-green-50 text-green-800 border-l-4 border-green-400",
    removed: "bg-red-50 text-red-800 border-l-4 border-red-400",
    unchanged: "bg-white text-gray-700",
  };

  const prefixes = {
    added: "+ ",
    removed: "- ",
    unchanged: "  ",
  };

  return (
    <div className={`px-3 py-0.5 whitespace-pre-wrap break-all ${styles[line.type]}`}>
      <span className="select-none opacity-60 mr-1">{prefixes[line.type]}</span>
      {line.content}
    </div>
  );
}
