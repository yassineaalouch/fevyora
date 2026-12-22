"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Heart, Plus } from "lucide-react";
import { ColorSwatches, useVariantSelection } from "@/components/catalog/ColorSwatches";
import { SectionTitle } from "@/components/home/SectionTitle";
import { Container } from "@/components/ui/Container";
import { formatPrice } from "@/lib/format";
import type { BestSellerPick } from "@/lib/home";
import { productHref } from "@/lib/live";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/shop";

function BestSellerCard({ pick }: { pick: BestSellerPick }) {
  const { product, setSlug } = useVariantSelection(pick.group, pick.preferredSlug);
  const wishlist = useWishlist();
  const wished = wishlist.includes(product.slug);
  const [added, setAdded] = useState(false);

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#efe8e1]">
        <Link href={productHref(product.slug)} className="absolute inset-0">
          <Image
            key={product.slug}
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 45vw"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="sr-only">{pick.group.name}</span>
        </Link>
        {pick.badge ? (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium tracking-wide text-ivory uppercase">
            {pick.badge}
          </span>
        ) : null}
        <button
          type="button"
          aria-pressed={wished}
          aria-label={wished ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          onClick={() => toggleWishlist(product.slug)}
          className={`absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/85 shadow-sm transition hover:text-burgundy ${
            wished ? "text-burgundy" : "text-ink"
          }`}
        >
          <Heart className="h-4 w-4" fill={wished ? "currentColor" : "none"} strokeWidth={1.6} />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm leading-snug font-medium text-ink">
            <Link href={productHref(product.slug)} className="hover:text-burgundy">
              {pick.group.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-ink/75">{formatPrice(product.price)}</p>
          <ColorSwatches
            variants={pick.group.variants}
            selected={product.slug}
            onSelect={setSlug}
            size="sm"
            className="mt-2"
          />
        </div>
        <button
          type="button"
          aria-label={`Ajouter ${product.name} au panier`}
          onClick={() => {
            addToCart(product.slug);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition hover:border-burgundy hover:text-burgundy"
        >
          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>
      <p role="status" className="sr-only">
        {added ? `${product.name} ajouté au panier` : ""}
      </p>
    </article>
  );
}

function AutumnCard() {
  return (
    <Link href="/collections/vestes-manteaux" className="group relative block overflow-hidden rounded-2xl">
      <div className="relative aspect-[3/4]">
        <Image
          src="/images/home/silk-burgundy.jpg"
          alt=""
          fill
          sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 45vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-black/15" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
          <p className="font-serif text-[1.85rem] leading-[0.95] font-medium">
            The
            <span className="block">Autumn Edit</span>
          </p>
          <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-ivory/90">
            Une collection inspirée par la beauté du détail.
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm">
            Découvrir
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BestSellersSection({ picks }: { picks: BestSellerPick[] }) {
  return (
    <section className="bg-cream pt-12 pb-16 sm:pt-14 sm:pb-20" aria-labelledby="best-sellers-title">
      <Container>
        <SectionTitle id="best-sellers-title">Best sellers</SectionTitle>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 xl:grid-cols-5 xl:gap-4">
          {picks.map((pick) => (
            <BestSellerCard key={pick.group.id} pick={pick} />
          ))}
          <AutumnCard />
        </div>
      </Container>
    </section>
  );
}
