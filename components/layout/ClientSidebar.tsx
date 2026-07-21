"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { CLIENT_NAV } from "@/lib/configs/client-nav";
import { useAuthStore } from "@/lib/store/auth-store";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function ClientSidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  return (
    <nav className={cn("flex flex-col gap-1", className)}>
      {CLIENT_NAV.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "bg-fg text-bg" : "text-fg hover:bg-hover",
            )}
          >
            <Icon className="size-4" strokeWidth={1.75} />
            {item.label}
          </Link>
        );
      })}
      <button
        onClick={() => {
          logout();
          router.push("/");
        }}
        className="mt-4 flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-sm font-medium text-danger hover:bg-danger-bg"
      >
        <LogOut className="size-4" strokeWidth={1.75} />
        Déconnexion
      </button>
    </nav>
  );
}
