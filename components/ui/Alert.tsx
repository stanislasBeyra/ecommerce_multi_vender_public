import type { ReactNode } from "react";
import { Info, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "info" | "success" | "warning" | "danger";

const config: Record<Variant, { icon: typeof Info; classes: string }> = {
  info: { icon: Info, classes: "border-line bg-chip text-fg" },
  success: { icon: CheckCircle2, classes: "border-success/30 bg-success-bg text-success" },
  warning: { icon: AlertTriangle, classes: "border-warning/30 bg-warning-bg text-warning" },
  danger: { icon: XCircle, classes: "border-danger/30 bg-danger-bg text-danger" },
};

export function Alert({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: Variant;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  const { icon: Icon, classes } = config[variant];
  return (
    <div className={cn("flex items-start gap-3 rounded-[4px] border p-3.5", classes, className)}>
      <Icon className="mt-0.5 size-4 shrink-0" />
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-medium">{title}</p>
        {children && <div className="text-sm opacity-90">{children}</div>}
      </div>
    </div>
  );
}
