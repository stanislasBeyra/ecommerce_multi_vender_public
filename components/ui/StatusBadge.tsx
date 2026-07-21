import { Badge } from "@/components/ui/Badge";

type Variant = "default" | "success" | "danger" | "warning" | "outline";

const STATUS_MAP: Record<string, { label: string; variant: Variant }> = {
  en_attente: { label: "En attente", variant: "warning" },
  confirmee: { label: "Confirmée", variant: "default" },
  preparee: { label: "Préparée", variant: "default" },
  expediee: { label: "Expédiée", variant: "warning" },
  livree: { label: "Livrée", variant: "success" },
  annulee: { label: "Annulée", variant: "danger" },
  actif: { label: "Actif", variant: "success" },
  ouvert: { label: "Ouvert", variant: "success" },
  ferme: { label: "Fermé", variant: "outline" },
  inactif: { label: "Inactif", variant: "outline" },
  suspendu: { label: "Suspendu", variant: "danger" },
  reussi: { label: "Réussi", variant: "success" },
  echoue: { label: "Échoué", variant: "danger" },
  rembourse: { label: "Remboursé", variant: "warning" },
  en_cours: { label: "En cours", variant: "warning" },
  echange: { label: "Échangé", variant: "default" },
  refuse: { label: "Refusé", variant: "danger" },
  verse: { label: "Versé", variant: "success" },
  planifiee: { label: "Planifiée", variant: "default" },
  active: { label: "Active", variant: "success" },
  expiree: { label: "Expirée", variant: "outline" },
  approuve: { label: "Approuvé", variant: "success" },
  rejete: { label: "Rejeté", variant: "danger" },
  ouvert_litige: { label: "Ouvert", variant: "danger" },
  resolu: { label: "Résolu", variant: "success" },
  clos: { label: "Clos", variant: "outline" },
  faible: { label: "Faible", variant: "outline" },
  moyenne: { label: "Moyenne", variant: "warning" },
  haute: { label: "Haute", variant: "danger" },
};

export function StatusBadge({
  status,
  className,
  overrides,
}: {
  status: string;
  className?: string;
  overrides?: Partial<Record<string, { label: string; variant: Variant }>>;
}) {
  const entry = overrides?.[status] ?? STATUS_MAP[status] ?? { label: status, variant: "default" as Variant };
  return (
    <Badge variant={entry.variant} className={className}>
      {entry.label}
    </Badge>
  );
}

export const DISPUTE_STATUS_OVERRIDES = {
  ouvert: { label: "Ouvert", variant: "danger" as Variant },
};
