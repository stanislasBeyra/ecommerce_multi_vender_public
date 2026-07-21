"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { DASHBOARD_NAV } from "@/lib/configs/dashboard-nav";
import { useAuthStore } from "@/lib/store/auth-store";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function DashboardSidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className={cn("flex h-full flex-col gap-6 overflow-y-auto", className)}>
      <div className="px-1">
        <Logo />
      </div>
      <nav className="flex flex-1 flex-col gap-5">
        {DASHBOARD_NAV.map((group) => (
          <div key={group.titre} className="flex flex-col gap-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-faint">
              {group.phase !== "Pilotage" ? `${group.phase} · ` : ""}
              {group.titre}
            </p>
            {group.items.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-[4px] px-3 py-2 text-sm font-medium transition-colors",
                    active ? "bg-fg text-bg" : "text-fg hover:bg-hover",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <button
        onClick={() => {
          logout();
          router.push("/");
        }}
        className="flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-sm font-medium text-danger hover:bg-danger-bg"
      >
        <LogOut className="size-4" strokeWidth={1.75} />
        Déconnexion
      </button>
    </div>
  );
}
