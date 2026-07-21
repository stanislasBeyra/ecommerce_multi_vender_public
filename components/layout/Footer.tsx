import Link from "next/link";
import { Globe, MessageCircle, Share2, Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { SITE, FOOTER_LINKS } from "@/lib/configs/site";

export function Footer() {
  return (
    <footer className="bg-fg text-bg">
      <Container className="flex flex-col gap-10 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <Logo inverted />
            <p className="text-sm text-bg/70">{SITE.baseline}, connectant boutiques locales et clients partout en Côte d&apos;Ivoire.</p>
            <div className="mt-2 flex items-center gap-3">
              <Globe className="size-4 text-bg/70 hover:text-bg" />
              <MessageCircle className="size-4 text-bg/70 hover:text-bg" />
              <Share2 className="size-4 text-bg/70 hover:text-bg" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold">Boutique</p>
            {FOOTER_LINKS.boutique.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-bg/70 hover:text-bg">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold">Aide</p>
            {FOOTER_LINKS.aide.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-bg/70 hover:text-bg">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold">Contact</p>
            <span className="flex items-center gap-2 text-sm text-bg/70">
              <Phone className="size-3.5" /> {SITE.telephone}
            </span>
            <span className="flex items-center gap-2 text-sm text-bg/70">
              <Mail className="size-3.5" /> {SITE.email}
            </span>
            <span className="flex items-center gap-2 text-sm text-bg/70">
              <MapPin className="size-3.5" /> {SITE.adresse}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-bg/15 pt-6 text-xs text-bg/60 md:flex-row">
          <span>© {new Date().getFullYear()} CIDevMarket · CIDevStudio, Abidjan.</span>
          <div className="flex gap-4">
            <Link href="/faq" className="hover:text-bg">
              FAQ
            </Link>
            <Link href="/a-propos" className="hover:text-bg">
              À propos
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
