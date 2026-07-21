"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = "md",
  className,
}: {
  value: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "size-3.5", md: "size-4", lg: "size-5" };
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(sizes[size], i < Math.round(value) ? "fill-fg text-fg" : "fill-transparent text-faint")}
          />
        ))}
      </div>
      {count !== undefined && <span className="text-xs text-muted">({count})</span>}
    </div>
  );
}

export function RatingInput({
  value,
  onChange,
  size = "lg",
}: {
  value: number;
  onChange: (value: number) => void;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "size-5", md: "size-6", lg: "size-8" };
  return (
    <div className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < value;
        return (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} étoile${i > 0 ? "s" : ""}`}
            onClick={() => onChange(i + 1)}
            className="transition-transform hover:scale-110"
          >
            <Star className={cn(sizes[size], filled ? "fill-fg text-fg" : "fill-transparent text-faint")} />
          </button>
        );
      })}
    </div>
  );
}
