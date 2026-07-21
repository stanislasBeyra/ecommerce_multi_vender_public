import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({ className, active, ...props }: ChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-3.5 py-1.5 text-sm font-medium transition-colors",
        active ? "border-fg bg-fg text-bg" : "border-line bg-bg text-fg hover:bg-hover",
        className,
      )}
      {...props}
    />
  );
}
