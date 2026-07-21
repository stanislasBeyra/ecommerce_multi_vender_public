import { forwardRef, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <label htmlFor={inputId} className={cn("inline-flex items-center gap-2 cursor-pointer select-none", className)}>
        <span className="relative inline-flex size-4 shrink-0">
          <input ref={ref} id={inputId} type="checkbox" className="peer sr-only" {...props} />
          <span className="size-4 rounded-[4px] border border-line bg-bg peer-checked:bg-fg peer-checked:border-fg transition-colors" />
          <Check className="pointer-events-none absolute inset-0 m-auto size-3 text-bg opacity-0 peer-checked:opacity-100" />
        </span>
        {label && <span className="text-sm text-fg">{label}</span>}
      </label>
    );
  },
);
Checkbox.displayName = "Checkbox";
