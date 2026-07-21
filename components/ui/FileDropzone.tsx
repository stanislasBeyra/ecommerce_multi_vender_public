"use client";

import { useRef, useState, type DragEvent } from "react";
import { UploadCloud, X, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export function FileDropzone({
  onFiles,
  files,
  onRemove,
  accept = "image/*",
  multiple = true,
  className,
}: {
  onFiles: (files: File[]) => void;
  files: File[];
  onRemove: (index: number) => void;
  accept?: string;
  multiple?: boolean;
  className?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    onFiles(Array.from(e.dataTransfer.files));
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-[4px] border border-dashed p-8 text-center transition-colors",
          dragging ? "border-fg bg-hover" : "border-line",
        )}
      >
        <UploadCloud className="size-6 text-muted" strokeWidth={1.5} />
        <p className="text-sm text-fg">Glissez-déposez vos fichiers ici</p>
        <p className="text-xs text-muted">ou cliquez pour parcourir</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => e.target.files && onFiles(Array.from(e.target.files))}
        />
      </div>
      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`} className="flex items-center gap-2 rounded-[4px] border border-line px-3 py-2">
              <FileText className="size-4 shrink-0 text-muted" />
              <span className="flex-1 truncate text-sm text-fg">{file.name}</span>
              <button aria-label="Retirer" onClick={() => onRemove(i)} className="text-muted hover:text-fg">
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
