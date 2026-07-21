import { MapPin, Pencil, Trash2 } from "lucide-react";
import type { Address } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";

export function AddressCard({
  address,
  onEdit,
  onDelete,
}: {
  address: Address;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex items-start gap-3 rounded-[4px] border border-line p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-chip">
        <MapPin className="size-4 text-fg" strokeWidth={1.5} />
      </span>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-fg">{address.label}</p>
          {address.parDefaut && <Badge variant="default">Par défaut</Badge>}
        </div>
        <p className="text-sm text-muted">
          {address.rue}, {address.commune}, {address.ville}
        </p>
        {address.indications && <p className="text-xs text-faint">{address.indications}</p>}
      </div>
      <div className="flex gap-1">
        {onEdit && (
          <IconButton aria-label="Modifier l'adresse" variant="ghost" size="sm" onClick={onEdit}>
            <Pencil className="size-3.5" />
          </IconButton>
        )}
        {onDelete && (
          <IconButton aria-label="Supprimer l'adresse" variant="ghost" size="sm" onClick={onDelete}>
            <Trash2 className="size-3.5" />
          </IconButton>
        )}
      </div>
    </div>
  );
}
