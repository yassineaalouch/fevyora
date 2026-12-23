"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { FillImage } from "@/components/catalog/FillImage";
import { closeQuickAdd, openCartDrawer, useQuickAddSlug } from "@/lib/cart-ui";
import { formatPrice } from "@/lib/format";
import { productHref, useLiveProducts } from "@/lib/live";
import { sizesOf } from "@/lib/sizes";
import { addToCart } from "@/lib/shop";
import type { Product } from "@/lib/types";

export function QuickAdd() {
  const slug = useQuickAddSlug();
  const catalog = useLiveProducts();
  const product = slug ? catalog.find((item) => item.slug === slug) : undefined;
  if (!product) return null;
  return <QuickAddSheet key={product.slug} product={product} />;
}

function QuickAddSheet({ product }: { product: Product }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuickAdd();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="quick-add-title">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fermer"
        className="absolute inset-0 bg-ink/45"
        onClick={closeQuickAdd}
      />
      <div className="animate-rise absolute inset-x-0 bottom-0 mx-auto w-full max-w-lg rounded-t-[10px] bg-ivory p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:rounded-[10px] sm:p-7">
        <div className="flex gap-4">
          <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-[6px] bg-beige">
            <FillImage src={product.image} alt="" sizes="96px" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="quick-add-title" className="font-serif text-2xl leading-tight text-ink">
              {product.name}
            </h2>
            <p className="mt-1 flex items-baseline gap-2 text-sm">
              {product.compareAt && product.compareAt > product.price ? (
                <span className="text-muted line-through">{formatPrice(product.compareAt)}</span>
              ) : null}
              <span className="text-ink">{formatPrice(product.price)}</span>
            </p>
            <Link
              href={productHref(product.slug)}
              onClick={closeQuickAdd}
              className="mt-3 inline-block text-sm text-muted underline underline-offset-4 hover:text-burgundy"
            >
              Voir la fiche complète
            </Link>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Fermer"
            onClick={closeQuickAdd}
            className="grid h-11 w-11 shrink-0 place-items-center text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <p className="mt-6 text-sm text-ink">Choisissez votre taille</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {sizesOf(product).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                addToCart(product.slug, size);
                openCartDrawer();
              }}
              className="h-12 rounded-[6px] border border-ink/20 px-2 text-sm text-ink transition hover:border-burgundy hover:bg-burgundy hover:text-ivory"
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
