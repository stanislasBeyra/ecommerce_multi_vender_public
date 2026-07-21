import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, User, Package, Heart, Star, Bell, Undo2, ShieldCheck } from "lucide-react";

export interface ClientNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const CLIENT_NAV: ClientNavItem[] = [
  { label: "Tableau de bord", href: "/client/dashboard", icon: LayoutDashboard },
  { label: "Mon profil", href: "/client/profil", icon: User },
  { label: "Mes commandes", href: "/client/commandes", icon: Package },
  { label: "Mes favoris", href: "/client/favoris", icon: Heart },
  { label: "Mes avis", href: "/client/avis", icon: Star },
  { label: "Notifications", href: "/client/notifications", icon: Bell },
  { label: "Retours / litiges", href: "/client/retours", icon: Undo2 },
  { label: "Sécurité", href: "/client/securite", icon: ShieldCheck },
];
