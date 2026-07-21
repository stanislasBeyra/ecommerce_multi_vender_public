import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { PersonSilhouette } from "@/components/ui/PersonSilhouette";
import { Rating } from "@/components/ui/Rating";

export function AuthSplitLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-fg p-10 text-bg lg:flex">
        <Logo inverted />
        <div className="relative z-10 flex flex-col items-center gap-8">
          <PersonSilhouette className="h-56 w-auto" />
          <blockquote className="max-w-sm text-center text-xl font-light leading-relaxed">
            « Grâce à CIDevMarket, je commande mes produits favoris et je paie en Mobile Money en toute
            simplicité, où que je sois en Côte d&apos;Ivoire. »
          </blockquote>
          <div className="flex flex-col items-center gap-1.5">
            <Rating value={5} />
            <span className="text-sm text-bg/70">Awa C. — Cliente à Abidjan</span>
          </div>
        </div>
        <p className="text-xs text-bg/50">CIDevStudio · Abidjan, Côte d&apos;Ivoire</p>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-8 p-6 lg:w-1/2">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="w-full max-w-sm">{children}</div>
        <p className="text-center text-xs text-muted">
          <Link href="/" className="hover:text-fg">
            ← Retour à l&apos;accueil
          </Link>
        </p>
      </div>
    </div>
  );
}
