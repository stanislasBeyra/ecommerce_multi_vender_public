import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 shrink-0", className)}>
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-[4px] text-sm font-bold",
          inverted ? "bg-bg text-fg" : "bg-fg text-bg",
        )}
      >
        CI
      </span>
      <span className="text-base font-semibold tracking-tight">CIDevMarket</span>
    </Link>
  );
}
