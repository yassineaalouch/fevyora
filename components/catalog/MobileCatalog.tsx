"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { ColorSwatches, useVariantSelection } from "@/components/catalog/ColorSwatches";
import { FillImage } from "@/components/catalog/FillImage";
import { formatPrice } from "@/lib/format";
import { groupProducts, type ProductGroup } from "@/lib/families";
import { productHref, useLiveProducts } from "@/lib/live";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/shop";

const filters = [
  { id: "toutes", label: "Toutes" },
  { id: "abayas-robes", label: "Abayas" },
  { id: "ensembles", label: "Ensembles" },
  { id: "vestes-manteaux", label: "Vestes" },
  { id: "jupes-tops", label: "Jupes" },
] as const;

export function MobileCatalog() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("toutes");
  const [ready, setReady] = useState(false);
  const wishlist = useWishlist();

  useEffect(() => setReady(true), []);
  const catalog = useLiveProducts();
  const visible = useMemo(() => {
    const list = filter === "toutes" ? catalog : catalog.filter((product) => product.collection === filter);
    return groupProducts(list);
  }, [catalog, filter]);

  return (
    <div className="px-4 pt-3 pb-6">
      <div className="flex gap-2 overflow-x-auto pb-4">
        {filters.map((item) => {
          const on = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(item.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${on ? "bg-burgundy text-ivory" : "bg-ivory text-ink"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
        {visible.map((group) => (
          <li key={group.id}>
            <MobileProductTile group={group} ready={ready} wishlist={wishlist} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileProductTile({
  group,
  ready,
  wishlist,
}: {
  group: ProductGroup;
  ready: boolean;
  wishlist: string[];
}) {
  const { product, setSlug } = useVariantSelection(group);
  const wished = ready && wishlist.includes(product.slug);

  return (
    <article>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-beige">
        <Link href={productHref(product.slug)} className="absolute inset-0">
          <FillImage key={product.slug} src={product.image} alt={product.imageAlt} sizes="50vw" />
          <span className="sr-only">{group.name}</span>
        </Link>
        <button
          type="button"
          aria-pressed={wished}
          aria-label={wished ? `Retirer ${group.name} des favoris` : `Ajouter ${group.name} aux favoris`}
          onClick={() => toggleWishlist(product.slug)}
          className="absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full bg-ivory/90 text-ink"
        >
          <Heart className="h-3.5 w-3.5" fill={wished ? "currentColor" : "none"} strokeWidth={1.7} />
        </button>
      </div>
      <div className="mt-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="min-w-0 truncate text-sm text-ink">
            <Link href={productHref(product.slug)}>{group.name}</Link>
          </h2>
          <button
            type="button"
            aria-label={`Ajouter ${group.name} au panier`}
            onClick={() => addToCart(product.slug)}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-burgundy text-ivory"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>
        <ColorSwatches
          variants={group.variants}
          selected={product.slug}
          onSelect={setSlug}
          size="sm"
          className="mt-1"
        />
        <p className="text-sm text-ink">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
