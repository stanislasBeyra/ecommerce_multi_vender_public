"use client";

import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { useToastStore } from "@/lib/store/toast-store";
import { cn } from "@/lib/utils";

const ICONS = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
};

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.variant];
        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "reveal flex items-start gap-3 rounded-[4px] border border-line bg-bg p-3.5 text-fg",
            )}
          >
            <Icon
              className={cn(
                "mt-0.5 size-4 shrink-0",
                toast.variant === "success" && "text-success",
                toast.variant === "error" && "text-danger",
                toast.variant === "warning" && "text-warning",
              )}
            />
            <div className="flex-1">
              <p className="text-sm font-medium">{toast.titre}</p>
              {toast.description && <p className="text-xs text-muted">{toast.description}</p>}
            </div>
            <button aria-label="Fermer" onClick={() => dismiss(toast.id)} className="text-muted hover:text-fg">
              <X className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
