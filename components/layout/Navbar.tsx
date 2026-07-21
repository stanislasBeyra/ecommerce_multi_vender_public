"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SearchBar } from "@/components/ui/SearchBar";
import { IconButton } from "@/components/ui/IconButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { PUBLIC_NAV } from "@/lib/configs/site";
import { useCartStore } from "@/lib/store/cart-store";
import { useFavoritesStore } from "@/lib/store/favorites-store";
import { useAuthStore } from "@/lib/store/auth-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.count());
  const favCount = useFavoritesStore((s) => s.ids.length);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {PUBLIC_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-fg",
                pathname === item.href ? "text-fg" : "text-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden max-w-xs flex-1 md:block">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Rechercher un produit…"
            onSubmit={() => query.trim() && router.push(`/recherche?q=${encodeURIComponent(query)}`)}
          />
        </div>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Link href="/client/favoris" className="relative hidden sm:inline-flex">
            <IconButton aria-label="Favoris" variant="ghost">
              <Heart className="size-4" />
            </IconButton>
            {favCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-fg text-[10px] text-bg">
                {favCount}
              </span>
            )}
          </Link>
          <Link href="/panier" className="relative">
            <IconButton aria-label="Panier">
              <ShoppingBag className="size-4" />
            </IconButton>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-fg text-[10px] text-bg">
                {cartCount}
              </span>
            )}
          </Link>
          <Link href={isAuthenticated ? "/client/dashboard" : "/auth/connexion"} className="hidden sm:inline-flex">
            <IconButton aria-label="Mon compte" variant="ghost">
              <User className="size-4" />
            </IconButton>
          </Link>
          <IconButton
            aria-label="Ouvrir le menu"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </IconButton>
        </div>
      </div>
      {mobileOpen && (
        <div className="border-t border-line px-4 py-4 md:hidden">
          <div className="mb-4">
            <SearchBar value={query} onChange={setQuery} placeholder="Rechercher un produit…" />
          </div>
          <nav className="flex flex-col gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[4px] px-3 py-2.5 text-sm font-medium text-fg hover:bg-hover"
              >
                {item.label}
              </Link>
            ))}
            {!isAuthenticated ? (
              <Link href="/auth/connexion" onClick={() => setMobileOpen(false)}>
                <Button fullWidth className="mt-2">
                  Connexion
                </Button>
              </Link>
            ) : (
              <Link href="/client/dashboard" onClick={() => setMobileOpen(false)}>
                <Button fullWidth className="mt-2">
                  Mon espace client
                </Button>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
