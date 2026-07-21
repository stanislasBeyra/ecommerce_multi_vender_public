import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", align === "center" && "items-center text-center")}>
        {eyebrow && <span className="text-xs font-semibold uppercase tracking-widest text-muted">{eyebrow}</span>}
        <h2 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">{title}</h2>
        {description && <p className="max-w-xl text-sm text-muted md:text-base">{description}</p>}
      </div>
      {action}
    </div>
  );
}
