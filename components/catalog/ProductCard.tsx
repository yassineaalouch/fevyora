"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ColorSwatches, useVariantSelection } from "@/components/catalog/ColorSwatches";
import { DiscountBadge } from "@/components/catalog/DiscountBadge";
import { FillImage } from "@/components/catalog/FillImage";
import { PhotoNote } from "@/components/catalog/PhotoNote";
import { openQuickAdd } from "@/lib/cart-ui";
import type { ProductGroup } from "@/lib/families";
import { formatPrice } from "@/lib/format";
import { productHref } from "@/lib/live";
import { toggleWishlist, useWishlist } from "@/lib/shop";

/** Carte unique du site : accueil, boutique, collections, favoris et recherche. */
export function ProductCard({ group, preferredSlug }: { group: ProductGroup; preferredSlug?: string }) {
  const { product, setSlug } = useVariantSelection(group, preferredSlug);
  const wishlist = useWishlist();
  const wished = wishlist.includes(product.slug);
  const second = product.gallery?.find((src) => src !== product.image);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-cream-deep">
        <Link href={productHref(product.slug)} className="absolute inset-0">
          <FillImage
            key={product.slug}
            src={product.image}
            alt={product.imageAlt}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-top"
          />
          {second ? (
            <span className="absolute inset-0 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
              <FillImage key={second} src={second} alt="" sizes="25vw" className="object-top" />
            </span>
          ) : null}
          <span className="sr-only">{group.name}</span>
        </Link>
        <DiscountBadge price={product.price} compareAt={product.compareAt} />
        <button
          type="button"
          aria-pressed={wished}
          aria-label={wished ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          onClick={() => toggleWishlist(product.slug)}
          className={`absolute top-1 right-1 grid h-11 w-11 place-items-center transition hover:text-burgundy ${
            wished ? "text-burgundy" : "text-ink"
          }`}
        >
          <Heart className="h-[18px] w-[18px]" fill={wished ? "currentColor" : "none"} strokeWidth={1.5} />
        </button>
      </div>
      <PhotoNote className="mt-1.5" />
      <div className="mt-2 flex flex-1 flex-col">
        <h3 className="text-sm leading-snug text-ink">
          <Link href={productHref(product.slug)} className="hover:text-burgundy">
            {group.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-baseline gap-2 text-sm">
          {product.compareAt && product.compareAt > product.price ? (
            <span className="text-xs text-muted line-through">{formatPrice(product.compareAt)}</span>
          ) : null}
          <span className="font-medium text-ink">{formatPrice(product.price)}</span>
        </p>
        <ColorSwatches
          variants={group.variants}
          selected={product.slug}
          onSelect={setSlug}
          size="sm"
          className="mt-2"
        />
        <div className="mt-auto pt-3">
          <button
            type="button"
            aria-label={`Choisir la taille de ${product.name}`}
            onClick={() => openQuickAdd(product.slug)}
            className="h-11 w-full rounded-[6px] border border-ink/20 text-[13px] text-ink transition hover:border-burgundy hover:bg-burgundy hover:text-ivory"
          >
            Choisir la taille
          </button>
        </div>
      </div>
    </article>
  );
}
