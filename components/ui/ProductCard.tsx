"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PriceTag } from "@/components/ui/PriceTag";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";
import { useFavoritesStore } from "@/lib/store/favorites-store";
import { useCartStore } from "@/lib/store/cart-store";
import { useToastStore } from "@/lib/store/toast-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(product.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);
  const push = useToastStore((s) => s.push);

  const discountPct =
    product.prixBarre && product.prixBarre > product.prix
      ? Math.round(100 - (product.prix / product.prixBarre) * 100)
      : null;

  return (
    <div className={cn("group flex flex-col gap-3 reveal", className)}>
      <div className="relative">
        <Link href={`/produit/${product.slug}`} className="block">
          <PlaceholderImage seed={product.imageSeed} className="aspect-square w-full transition-opacity group-hover:opacity-85" />
        </Link>
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {discountPct && <Badge variant="danger">-{discountPct}%</Badge>}
          {product.nouveau && <Badge variant="default">Nouveau</Badge>}
        </div>
        <IconButton
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          variant="solid"
          size="sm"
          onClick={() => {
            toggleFavorite(product.id);
            push({
              titre: isFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
              variant: "success",
            });
          }}
          className="absolute right-2 top-2 !bg-bg !text-fg border border-line"
        >
          <Heart className={cn("size-4", isFavorite && "fill-fg")} />
        </IconButton>
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <span className="text-xs text-muted">{product.boutiqueNom}</span>
        <Link href={`/produit/${product.slug}`} className="text-sm font-medium text-fg hover:opacity-70 line-clamp-2">
          {product.nom}
        </Link>
        <Rating value={product.note} count={product.nbAvis} size="sm" />
        <div className="mt-1 flex items-center justify-between gap-2">
          <PriceTag price={product.prix} originalPrice={product.prixBarre} size="sm" />
          <IconButton
            aria-label="Ajouter au panier"
            size="sm"
            onClick={() => {
              addItem(product, 1);
              push({ titre: "Ajouté au panier", description: product.nom, variant: "success" });
            }}
          >
            <ShoppingBag className="size-4" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
