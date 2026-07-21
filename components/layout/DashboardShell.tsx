"use client";

import { type ReactNode, useState } from "react";
import { X } from "lucide-react";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { IconButton } from "@/components/ui/IconButton";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 border-r border-line p-4 lg:block">
        <DashboardSidebar />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-fg/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 flex h-full w-72 flex-col border-r border-line bg-bg p-4">
            <IconButton
              aria-label="Fermer le menu"
              variant="ghost"
              size="sm"
              className="absolute right-3 top-3"
              onClick={() => setMobileOpen(false)}
            >
              <X className="size-4" />
            </IconButton>
            <DashboardSidebar />
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 bg-bg p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
