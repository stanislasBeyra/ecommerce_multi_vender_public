"use client";

import { type ReactNode, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { IconButton } from "@/components/ui/IconButton";
import { ClientSidebar } from "@/components/layout/ClientSidebar";
import { Container } from "@/components/ui/Container";
import { useAuthStore } from "@/lib/store/auth-store";

export function ClientShell({ children }: { children: ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <Container className="flex h-16 items-center gap-3">
          <IconButton
            aria-label="Ouvrir le menu"
            variant="ghost"
            className="lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </IconButton>
          <Logo />
          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle />
            <Link href="/client/profil" className="flex items-center gap-2">
              <Avatar name={user ? `${user.prenom} ${user.nom}` : "Client"} size="sm" />
              <span className="hidden text-sm font-medium text-fg sm:inline">
                {user ? user.prenom : "Client"}
              </span>
            </Link>
          </div>
        </Container>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-64 shrink-0 border-r border-line p-4 lg:block">
          <ClientSidebar />
        </aside>
        {mobileOpen && (
          <div className="fixed inset-0 z-30 flex lg:hidden">
            <div className="absolute inset-0 bg-fg/40" onClick={() => setMobileOpen(false)} />
            <div className="relative z-10 h-full w-64 border-r border-line bg-bg p-4">
              <ClientSidebar />
            </div>
          </div>
        )}
        <main className="flex-1 bg-bg p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
