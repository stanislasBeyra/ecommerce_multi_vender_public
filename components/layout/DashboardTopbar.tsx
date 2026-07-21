"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Menu } from "lucide-react";
import { SearchBar } from "@/components/ui/SearchBar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { IconButton } from "@/components/ui/IconButton";
import { Avatar } from "@/components/ui/Avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { notificationsDb } from "@/lib/services/db";

export function DashboardTopbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [query, setQuery] = useState("");
  const user = useAuthStore((s) => s.user);
  const unread = typeof window !== "undefined" ? notificationsDb.getAll().filter((n) => !n.lue).length : 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-bg px-4 md:px-6">
      <IconButton aria-label="Ouvrir le menu" variant="ghost" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="size-4" />
      </IconButton>
      <div className="hidden max-w-xs flex-1 sm:block">
        <SearchBar value={query} onChange={setQuery} placeholder="Rechercher…" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <Link href="/dashboard/notifications-admin" className="relative">
          <IconButton aria-label="Notifications" variant="ghost">
            <Bell className="size-4" />
          </IconButton>
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-fg text-[10px] text-bg">
              {unread}
            </span>
          )}
        </Link>
        <div className="flex items-center gap-2 border-l border-line pl-3">
          <Avatar name={user ? `${user.prenom} ${user.nom}` : "Admin"} size="sm" />
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-medium text-fg leading-tight">{user ? `${user.prenom} ${user.nom}` : "Admin"}</span>
            <span className="text-xs capitalize text-muted leading-tight">{user?.role ?? "admin"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
