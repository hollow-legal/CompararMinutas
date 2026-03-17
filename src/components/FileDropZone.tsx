"use client";

import { useRef, useState, DragEvent, ChangeEvent } from "react";

interface FileDropZoneProps {
  label: string;
  accept?: string;
  file: File | null;
  onFileChange: (file: File) => void;
}

const ACCEPTED_TYPES = [
  "text/plain",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
];

export default function FileDropZone({
  label,
  accept = ".txt,.pdf,.docx,.doc",
  file,
  onFileChange,
}: FileDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && ACCEPTED_TYPES.includes(dropped.type)) {
      onFileChange(dropped);
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) onFileChange(selected);
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`
        border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
        ${dragging ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"}
        ${file ? "bg-green-50 border-green-400" : ""}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />
      <div className="flex flex-col items-center gap-2">
        <div className="text-3xl">{file ? "✅" : "📄"}</div>
        <p className="font-semibold text-gray-700">{label}</p>
        {file ? (
          <p className="text-sm text-green-700 font-medium truncate max-w-full px-2">
            {file.name}
          </p>
        ) : (
          <p className="text-sm text-gray-500">
            Arraste um arquivo ou clique para selecionar
            <br />
            <span className="text-xs text-gray-400">PDF, DOCX ou TXT</span>
          </p>
        )}
      </div>
    </div>
  );
}
