"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/lib/configs/storage-keys";

interface FavoritesState {
  ids: string[];
  toggle: (produitId: string) => void;
  isFavorite: (produitId: string) => boolean;
  remove: (produitId: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (produitId) =>
        set((state) => ({
          ids: state.ids.includes(produitId)
            ? state.ids.filter((id) => id !== produitId)
            : [...state.ids, produitId],
        })),
      isFavorite: (produitId) => get().ids.includes(produitId),
      remove: (produitId) => set((state) => ({ ids: state.ids.filter((id) => id !== produitId) })),
    }),
    { name: STORAGE_KEYS.favorites },
  ),
);
