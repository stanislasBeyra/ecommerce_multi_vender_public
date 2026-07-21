"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchBar({
  value,
  onChange,
  placeholder = "Rechercher…",
  onSubmit,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  className?: string;
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className={cn("relative flex items-center", className)}
    >
      <Search className="absolute left-3 size-4 text-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-[4px] border border-line bg-bg pl-9 pr-9 text-sm text-fg placeholder:text-faint outline-none focus:border-fg"
      />
      {value && (
        <button
          type="button"
          aria-label="Effacer"
          onClick={() => onChange("")}
          className="absolute right-3 text-muted hover:text-fg"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}
