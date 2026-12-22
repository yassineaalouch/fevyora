"use client";

import { setLineSize } from "@/lib/shop";
import { sizesOf } from "@/lib/sizes";
import type { Product } from "@/lib/types";

export function LineSize({ lineKey, size, product }: { lineKey: string; size?: string; product: Product }) {
  const options = sizesOf(product);
  return (
    <label className={`mt-1 flex items-center gap-2 text-sm ${size ? "text-muted" : "text-burgundy"}`}>
      Taille
      <select
        value={size ?? ""}
        aria-invalid={size ? undefined : true}
        onChange={(event) => setLineSize(lineKey, event.target.value)}
        className="h-9 rounded-[6px] border border-ink/15 bg-ivory px-2 text-ink"
      >
        {size ? null : (
          <option value="" disabled>
            À choisir
          </option>
        )}
        {size && !options.includes(size) ? <option value={size}>{size}</option> : null}
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}
