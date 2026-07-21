import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const inputId = id ?? `${props.name}-${props.value}`;
    return (
      <label
        htmlFor={inputId}
        className={cn(
          "flex items-center gap-3 cursor-pointer select-none rounded-[4px] border border-line px-3 py-2.5 has-[:checked]:border-fg transition-colors",
          className,
        )}
      >
        <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
          <input ref={ref} id={inputId} type="radio" className="peer sr-only" {...props} />
          <span className="size-4 rounded-full border border-line peer-checked:border-fg transition-colors" />
          <span className="absolute size-2 rounded-full bg-fg opacity-0 peer-checked:opacity-100 transition-opacity" />
        </span>
        <span className="flex flex-col">
          {label && <span className="text-sm font-medium text-fg">{label}</span>}
          {description && <span className="text-xs text-muted">{description}</span>}
        </span>
      </label>
    );
  },
);
Radio.displayName = "Radio";
