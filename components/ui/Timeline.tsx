import { Check } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

export interface TimelineStep {
  label: string;
  date?: string;
  description?: string;
  done: boolean;
  current?: boolean;
}

export function Timeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col", className)}>
      {steps.map((step, i) => (
        <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
          {i < steps.length - 1 && (
            <span
              className={cn("absolute left-[11px] top-6 h-full w-px", step.done ? "bg-fg" : "bg-line")}
              aria-hidden
            />
          )}
          <span
            className={cn(
              "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs",
              step.done ? "border-fg bg-fg text-bg" : step.current ? "border-fg text-fg" : "border-line text-faint",
            )}
          >
            {step.done ? <Check className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current" />}
          </span>
          <div className="flex flex-col gap-0.5">
            <span className={cn("text-sm font-medium", step.done || step.current ? "text-fg" : "text-muted")}>
              {step.label}
            </span>
            {step.date && <span className="text-xs text-muted">{formatDate(step.date, true)}</span>}
            {step.description && <span className="text-xs text-muted">{step.description}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
