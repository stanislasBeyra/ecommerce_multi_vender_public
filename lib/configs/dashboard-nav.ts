import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  BarChart3,
  Settings,
  Users,
  Store,
  Building2,
  UserCog,
  LayoutGrid,
  ListTree,
  Package,
  Boxes,
  Images,
  ShoppingCart,
  CreditCard,
  Percent,
  BookOpen,
  Banknote,
  Calculator,
  History,
  Tag,
  Star,
  Bell,
  Undo2,
  AlertTriangle,
} from "lucide-react";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface DashboardNavGroup {
  phase: string;
  titre: string;
  items: DashboardNavItem[];
}

export const DASHBOARD_NAV: DashboardNavGroup[] = [
  {
    phase: "Pilotage",
    titre: "Pilotage",
    items: [
      { label: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
      { label: "Analytique", href: "/dashboard/analytics", icon: BarChart3 },
      { label: "Paramètres", href: "/dashboard/parametres", icon: Settings },
    ],
  },
  {
    phase: "Phase 1",
    titre: "Acteurs",
    items: [
      { label: "Utilisateurs", href: "/dashboard/utilisateurs", icon: Users },
      { label: "Boutiques", href: "/dashboard/boutiques", icon: Store },
      { label: "Magasins", href: "/dashboard/magasins", icon: Building2 },
      { label: "Employés", href: "/dashboard/employes", icon: UserCog },
    ],
  },
  {
    phase: "Phase 2",
    titre: "Catalogue",
    items: [
      { label: "Catégories", href: "/dashboard/categories", icon: LayoutGrid },
      { label: "Sous-catégories", href: "/dashboard/sous-categories", icon: ListTree },
      { label: "Produits", href: "/dashboard/produits", icon: Package },
      { label: "Stock", href: "/dashboard/stock", icon: Boxes },
      { label: "Médias", href: "/dashboard/medias", icon: Images },
    ],
  },
  {
    phase: "Phase 3",
    titre: "Ventes",
    items: [{ label: "Commandes", href: "/dashboard/commandes", icon: ShoppingCart }],
  },
  {
    phase: "Phase 4",
    titre: "Finance",
    items: [
      { label: "Paiements", href: "/dashboard/paiements", icon: CreditCard },
      { label: "Commissions", href: "/dashboard/commissions", icon: Percent },
      { label: "Comptabilité", href: "/dashboard/comptabilite", icon: BookOpen },
      { label: "Reversements", href: "/dashboard/reversements", icon: Banknote },
    ],
  },
  {
    phase: "Phase 5",
    titre: "Caisse / POS",
    items: [
      { label: "Caisse", href: "/dashboard/caisse", icon: Calculator },
      { label: "Historique caisse", href: "/dashboard/caisse/historique", icon: History },
    ],
  },
  {
    phase: "Phase 6",
    titre: "Expérience",
    items: [
      { label: "Promotions", href: "/dashboard/promotions", icon: Tag },
      { label: "Avis — modération", href: "/dashboard/avis-moderation", icon: Star },
      { label: "Notifications", href: "/dashboard/notifications-admin", icon: Bell },
    ],
  },
  {
    phase: "Phase 7",
    titre: "Support",
    items: [
      { label: "Retours", href: "/dashboard/retours", icon: Undo2 },
      { label: "Litiges", href: "/dashboard/litiges", icon: AlertTriangle },
    ],
  },
];
