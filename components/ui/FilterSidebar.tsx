"use client";

import type { Category } from "@/lib/types";
import { Checkbox } from "@/components/ui/Checkbox";
import { PriceRangeSlider } from "@/components/ui/PriceRangeSlider";
import { Button } from "@/components/ui/Button";

export interface CatalogFilters {
  categories: string[];
  priceRange: [number, number];
  enStockUniquement: boolean;
}

export function FilterSidebar({
  categories,
  filters,
  onChange,
  onReset,
  maxPrice = 200000,
}: {
  categories: Category[];
  filters: CatalogFilters;
  onChange: (filters: CatalogFilters) => void;
  onReset: () => void;
  maxPrice?: number;
}) {
  function toggleCategory(id: string) {
    const next = filters.categories.includes(id)
      ? filters.categories.filter((c) => c !== id)
      : [...filters.categories, id];
    onChange({ ...filters, categories: next });
  }

  return (
    <aside className="flex w-full flex-col gap-6 lg:w-64 lg:shrink-0">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-fg">Filtres</h3>
        <Button variant="link" size="sm" onClick={onReset}>
          Réinitialiser
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Catégorie</p>
        <div className="flex flex-col gap-2.5">
          {categories.map((cat) => (
            <Checkbox
              key={cat.id}
              label={`${cat.nom} (${cat.nbProduits})`}
              checked={filters.categories.includes(cat.id)}
              onChange={() => toggleCategory(cat.id)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Prix</p>
        <PriceRangeSlider
          min={0}
          max={maxPrice}
          value={filters.priceRange}
          onChange={(priceRange) => onChange({ ...filters, priceRange })}
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <Checkbox
          label="En stock uniquement"
          checked={filters.enStockUniquement}
          onChange={(e) => onChange({ ...filters, enStockUniquement: e.target.checked })}
        />
      </div>
    </aside>
  );
}
