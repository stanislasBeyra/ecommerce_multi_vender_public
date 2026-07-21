"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  onChange,
  className,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }).map((_, i) => i + 1);

  return (
    <nav className={cn("flex items-center justify-center gap-1", className)} aria-label="Pagination">
      <button
        aria-label="Page précédente"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="flex size-9 items-center justify-center rounded-[4px] border border-line text-fg transition-colors hover:bg-hover disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "flex size-9 items-center justify-center rounded-[4px] border text-sm transition-colors",
            p === page ? "border-fg bg-fg text-bg" : "border-line text-fg hover:bg-hover",
          )}
        >
          {p}
        </button>
      ))}
      <button
        aria-label="Page suivante"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="flex size-9 items-center justify-center rounded-[4px] border border-line text-fg transition-colors hover:bg-hover disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
