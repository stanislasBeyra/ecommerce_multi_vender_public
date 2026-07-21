import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex w-full items-center">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={step} className={cn("flex items-center", i < steps.length - 1 && "flex-1")}>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                  done ? "border-fg bg-fg text-bg" : active ? "border-fg text-fg" : "border-line text-faint",
                )}
              >
                {done ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span className={cn("hidden text-sm font-medium sm:inline", done || active ? "text-fg" : "text-muted")}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span className={cn("mx-3 h-px flex-1", done ? "bg-fg" : "bg-line")} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
