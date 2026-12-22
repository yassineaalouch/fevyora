"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { catalogColors, collections } from "@/lib/data";
import { groupProducts, type ProductGroup } from "@/lib/families";
import { useLiveProducts } from "@/lib/live";
import { sizesOf } from "@/lib/sizes";
import type { Product } from "@/lib/types";

const pageSize = 12;

type SortKey = "selection" | "price-asc" | "price-desc";

const sortLabels: Record<SortKey, string> = {
  selection: "Notre sélection",
  "price-asc": "Prix croissant",
  "price-desc": "Prix décroissant",
};

const priceRanges = [
  { id: "300", label: "Moins de 300 MAD", match: (price: number) => price < 300 },
  { id: "300-400", label: "300 à 400 MAD", match: (price: number) => price >= 300 && price <= 400 },
  { id: "400", label: "Plus de 400 MAD", match: (price: number) => price > 400 },
];

export function BoutiqueCatalog() {
  const catalog = useLiveProducts();
  const [category, setCategory] = useState<string | null>(null);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [range, setRange] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("selection");
  const [limit, setLimit] = useState(pageSize);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Seules les options présentes dans le catalogue sont proposées.
  const options = useMemo(
    () => ({
      categories: collections.filter((item) => catalog.some((product) => product.collection === item.slug)),
      sizes: [...new Set(catalog.flatMap(sizesOf))],
      colors: catalogColors.filter((color) => catalog.some((product) => product.colors?.includes(color.id))),
    }),
    [catalog],
  );

  const filtered = useMemo(() => {
    const priceMatch = priceRanges.find((item) => item.id === range)?.match;
    const matches = (product: Product) =>
      (!category || product.collection === category) &&
      (sizes.length === 0 || sizes.some((size) => sizesOf(product).includes(size))) &&
      (colors.length === 0 || colors.some((color) => product.colors?.includes(color))) &&
      (!priceMatch || priceMatch(product.price));
    const lead = (group: ProductGroup) => group.variants.find(matches) ?? group.variants[0];

    const groups = groupProducts(catalog)
      .filter((group) => group.variants.some(matches))
      .map((group) => ({ group, lead: lead(group) }));
    if (sort === "price-asc") groups.sort((a, b) => a.lead.price - b.lead.price);
    if (sort === "price-desc") groups.sort((a, b) => b.lead.price - a.lead.price);
    return groups;
  }, [catalog, category, sizes, colors, range, sort]);

  const activeFilters = sizes.length + colors.length + (range ? 1 : 0);
  const change = (action: () => void) => {
    action();
    setLimit(pageSize);
  };
  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  const reset = () =>
    change(() => {
      setCategory(null);
      setSizes([]);
      setColors([]);
      setRange(null);
    });

  return (
    <div>
      <div className="scrollbar-none -mx-5 flex gap-6 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Catégories">
        {[{ slug: null, name: "Tout" }, ...options.categories].map((item) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={category === item.slug}
            onClick={() => change(() => setCategory(item.slug))}
            className={`h-11 shrink-0 border-b text-sm whitespace-nowrap transition ${
              category === item.slug ? "border-burgundy text-burgundy" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 border-y border-ink/10 py-2">
        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="filtres-boutique"
          onClick={() => setFiltersOpen((open) => !open)}
          className="inline-flex h-11 items-center gap-2 text-sm text-ink"
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Filtrer{activeFilters ? ` (${activeFilters})` : ""}
        </button>
        <p role="status" className="hidden text-sm text-muted sm:block">
          {filtered.length} modèle{filtered.length > 1 ? "s" : ""}
        </p>
        <label className="flex items-center text-sm text-ink">
          <span className="sr-only">Trier par</span>
          <select
            value={sort}
            onChange={(event) => change(() => setSort(event.target.value as SortKey))}
            className="h-11 bg-transparent text-right"
          >
            {(Object.keys(sortLabels) as SortKey[]).map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtersOpen ? (
        <div id="filtres-boutique" className="grid gap-7 border-b border-ink/10 py-6 md:grid-cols-3">
          <fieldset>
            <legend className="text-sm text-ink">Taille</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {options.sizes.map((size) => (
                <FilterChip key={size} active={sizes.includes(size)} onClick={() => change(() => setSizes(toggle(sizes, size)))}>
                  {size}
                </FilterChip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm text-ink">Couleur</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {options.colors.map((color) => (
                <FilterChip
                  key={color.id}
                  active={colors.includes(color.id)}
                  onClick={() => change(() => setColors(toggle(colors, color.id)))}
                >
                  <span className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ backgroundColor: color.hex }} aria-hidden="true" />
                  {color.label}
                </FilterChip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm text-ink">Prix</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {priceRanges.map((item) => (
                <FilterChip
                  key={item.id}
                  active={range === item.id}
                  onClick={() => change(() => setRange(range === item.id ? null : item.id))}
                >
                  {item.label}
                </FilterChip>
              ))}
            </div>
          </fieldset>
          {activeFilters ? (
            <button type="button" onClick={reset} className="h-11 justify-self-start text-sm text-burgundy underline underline-offset-4">
              Effacer les filtres
            </button>
          ) : null}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl text-ink">Aucune pièce ne correspond à ces filtres.</p>
          <button type="button" onClick={reset} className="btn-secondary mt-6">
            Effacer les filtres
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {filtered.slice(0, limit).map(({ group, lead }) => (
            <li key={group.id}>
              <ProductCard group={group} preferredSlug={lead.slug} />
            </li>
          ))}
        </ul>
      )}

      {filtered.length > limit ? (
        <div className="mt-12 text-center">
          <button type="button" onClick={() => setLimit((value) => value + pageSize)} className="btn-secondary">
            Voir plus de pièces
          </button>
        </div>
      ) : null}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-[6px] border px-3 text-sm transition ${
        active ? "border-burgundy bg-burgundy text-ivory" : "border-ink/20 text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}
