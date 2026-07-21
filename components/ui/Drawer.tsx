"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/utils";

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "right",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  side?: "right" | "left";
}) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-fg/40" onClick={onClose} />
      <div
        className={cn(
          "relative z-10 flex h-full w-full max-w-sm flex-col border-line bg-bg reveal",
          side === "right" ? "ml-auto border-l" : "mr-auto border-r",
        )}
      >
        <div className="flex items-center justify-between border-b border-line p-4">
          {title && <h3 className="text-base font-semibold text-fg">{title}</h3>}
          <IconButton aria-label="Fermer" variant="ghost" size="sm" onClick={onClose} className="ml-auto">
            <X className="size-4" />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
