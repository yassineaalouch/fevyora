"use client";

import { useEffect, useState } from "react";
import { preferBordeaux, swatchFor, type ProductGroup } from "@/lib/families";
import type { Product } from "@/lib/types";

export function useVariantSelection(group: ProductGroup, preferredSlug?: string) {
  const variants = preferBordeaux(group.variants);
  const preferred =
    preferredSlug && variants.some((item) => item.slug === preferredSlug)
      ? preferredSlug
      : variants[0]?.slug ?? "";
  const [slug, setSlug] = useState(preferred);

  useEffect(() => {
    setSlug(preferred);
  }, [group.id, preferred]);

  const product = variants.find((item) => item.slug === slug) ?? variants[0];
  return { product, setSlug };
}

export function ColorSwatches({
  variants,
  selected,
  onSelect,
  className = "",
  size = "md",
}: {
  variants: Product[];
  selected: string;
  onSelect: (slug: string) => void;
  className?: string;
  size?: "sm" | "md";
}) {
  if (variants.length < 2) return null;
  const dot = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <div className={`flex flex-wrap gap-1 ${className}`} role="list" aria-label="Couleurs disponibles">
      {variants.map((product) => {
        const swatch = swatchFor(product);
        const active = product.slug === selected;
        return (
          <button
            key={product.slug}
            type="button"
            aria-label={swatch.label}
            aria-pressed={active}
            title={swatch.label}
            onClick={() => onSelect(product.slug)}
            className="grid h-6 w-6 place-items-center rounded-full"
          >
            <span
              className={`rounded-full border border-ink/20 ${dot} ${active ? "ring-2 ring-burgundy ring-offset-2" : ""}`}
              style={{ backgroundColor: swatch.hex }}
            />
          </button>
        );
      })}
    </div>
  );
}
