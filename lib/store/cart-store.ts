"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/configs/storage-keys";

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  addItem: (product: Product, quantite?: number) => void;
  removeItem: (produitId: string) => void;
  setQuantity: (produitId: string, quantite: number) => void;
  applyPromo: (code: string) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,
      addItem: (product, quantite = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.produitId === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.produitId === product.id ? { ...i, quantite: i.quantite + quantite } : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                produitId: product.id,
                nom: product.nom,
                imageSeed: product.imageSeed,
                prix: product.prix,
                quantite,
                boutiqueNom: product.boutiqueNom,
              },
            ],
          };
        }),
      removeItem: (produitId) =>
        set((state) => ({ items: state.items.filter((i) => i.produitId !== produitId) })),
      setQuantity: (produitId, quantite) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.produitId === produitId ? { ...i, quantite: Math.max(1, quantite) } : i,
          ),
        })),
      applyPromo: (code) => set({ promoCode: code }),
      clear: () => set({ items: [], promoCode: null }),
      count: () => get().items.reduce((sum, i) => sum + i.quantite, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + i.prix * i.quantite, 0),
    }),
    { name: STORAGE_KEYS.cart },
  ),
);
