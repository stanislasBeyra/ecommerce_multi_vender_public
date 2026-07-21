import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[4px] border border-dashed border-line p-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-chip">
        <Icon className="size-5 text-muted" strokeWidth={1.5} />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-fg">{title}</p>
        {description && <p className="max-w-xs text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
