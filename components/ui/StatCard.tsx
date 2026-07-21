import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  className,
}: {
  label: string;
  value: string;
  icon?: LucideIcon;
  trend?: { value: string; positive: boolean };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-[4px] border border-line bg-bg p-4", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        {Icon && (
          <span className="flex size-8 items-center justify-center rounded-[4px] bg-chip">
            <Icon className="size-4 text-fg" strokeWidth={1.5} />
          </span>
        )}
      </div>
      <span className="text-2xl font-semibold tracking-tight text-fg">{value}</span>
      {trend && (
        <span
          className={cn(
            "inline-flex w-fit items-center gap-1 text-xs font-medium",
            trend.positive ? "text-success" : "text-danger",
          )}
        >
          {trend.positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {trend.value}
        </span>
      )}
    </div>
  );
}
