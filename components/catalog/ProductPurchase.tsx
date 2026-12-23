"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { openCartDrawer } from "@/lib/cart-ui";
import { siblingsOf, swatchFor } from "@/lib/families";
import { formatPrice } from "@/lib/format";
import { productHref, useLiveProducts } from "@/lib/live";
import { metaViewContent } from "@/lib/meta";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/shop";
import { whatsappUrl } from "@/lib/site";
import { sizesOf } from "@/lib/sizes";
import { trackProduct } from "@/lib/track";
import type { Product } from "@/lib/types";

// Garde la taille choisie quand la cliente change de couleur.
let rememberedSize = "";

export function ProductPurchase({ product: initial }: { product: Product }) {
  const wishlist = useWishlist();
  const catalog = useLiveProducts();
  // Le prix en ligne peut être plus récent que celui de la page générée.
  const product = catalog.find((item) => item.slug === initial.slug) ?? initial;
  const wished = wishlist.includes(product.slug);
  const siblings = useMemo(() => siblingsOf(product, catalog), [product, catalog]);
  const sizes = sizesOf(product);
  const [size, setSize] = useState(() => (sizes.includes(rememberedSize) ? rememberedSize : ""));
  const [error, setError] = useState("");
  const [stickyVisible, setStickyVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sizesRef = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    trackProduct(initial.slug, window.location.pathname);
    metaViewContent(initial);
  }, [initial]);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    const observer = new IntersectionObserver(([entry]) => setStickyVisible(!entry.isIntersecting));
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  const buy = () => {
    if (!size) {
      setError("Choisissez votre taille.");
      sizesRef.current?.scrollIntoView({ block: "center" });
      sizesRef.current?.querySelector("button")?.focus({ preventScroll: true });
      return;
    }
    addToCart(product.slug, size);
    openCartDrawer();
  };

  return (
    <div className="pt-6 lg:pt-0">
      <h1 className="font-serif text-4xl leading-tight text-ink lg:text-5xl">{product.name}</h1>
      <p className="mt-3 flex flex-wrap items-baseline gap-3">
        {product.compareAt && product.compareAt > product.price ? (
          <span className="text-sm text-muted line-through">{formatPrice(product.compareAt)}</span>
        ) : null}
        <span className="text-xl text-ink">{formatPrice(product.price)}</span>
      </p>
      <p className="mt-1 text-sm text-muted">Livraison gratuite, paiement à la livraison.</p>
      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/85">{product.detail}</p>

      {siblings.length > 1 ? (
        <fieldset className="mt-7">
          <legend className="text-sm text-ink">
            Couleur : <span className="text-muted">{swatchFor(product).label}</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-1">
            {siblings.map((item) => {
              const swatch = swatchFor(item);
              const active = item.slug === product.slug;
              return (
                <Link
                  key={item.slug}
                  href={productHref(item.slug)}
                  scroll={false}
                  aria-label={swatch.label}
                  aria-current={active ? "true" : undefined}
                  title={swatch.label}
                  className="grid h-11 w-11 place-items-center"
                >
                  <span
                    className={`h-7 w-7 rounded-full border border-ink/20 ${active ? "ring-1 ring-burgundy ring-offset-3 ring-offset-cream" : ""}`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                </Link>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <fieldset ref={sizesRef} className="mt-6">
        <legend className="text-sm text-ink">
          Taille{size ? <span className="text-muted"> : {size}</span> : null}
        </legend>
        <div className="mt-2 grid max-w-md grid-cols-4 gap-2">
          {sizes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={size === item}
              onClick={() => {
                rememberedSize = item;
                setSize(item);
                setError("");
              }}
              className={`h-12 rounded-[6px] border px-2 text-sm transition ${
                size === item
                  ? "border-burgundy bg-burgundy text-ivory"
                  : error
                    ? "border-burgundy text-ink"
                    : "border-ink/20 text-ink hover:border-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p role="alert" className="mt-2 min-h-5 text-sm text-burgundy">
          {error}
        </p>
      </fieldset>

      <div className="mt-2 flex max-w-md gap-2">
        <button ref={buttonRef} type="button" className="btn-primary flex-1" onClick={buy}>
          Ajouter au panier
        </button>
        <button
          type="button"
          aria-pressed={wished}
          aria-label={wished ? "Retirer des favoris" : "Ajouter aux favoris"}
          onClick={() => toggleWishlist(product.slug)}
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-[6px] border border-ink/20 ${wished ? "text-burgundy" : "text-ink"}`}
        >
          <Heart className="h-[18px] w-[18px]" fill={wished ? "currentColor" : "none"} strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-8 max-w-md border-t border-ink/10">
        <details className="border-b border-ink/10 py-4" open>
          <summary className="cursor-pointer text-sm text-ink">Livraison et paiement</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            La livraison est gratuite partout au Maroc. Nous vous appelons pour confirmer la commande, puis vous
            payez en espèces à la réception.
          </p>
        </details>
        <details className="border-b border-ink/10 py-4">
          <summary className="cursor-pointer text-sm text-ink">Une hésitation sur la taille ?</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Écrivez-nous avant de commander avec votre taille habituelle, nous vous aidons à choisir.{" "}
            <a
              href={whatsappUrl(`Bonjour FEVYORA, j'ai une question sur la taille pour : ${product.name}`)}
              target="_blank"
              rel="noreferrer"
              className="text-burgundy underline underline-offset-4"
            >
              Écrire sur WhatsApp
            </a>
          </p>
        </details>
      </div>

      {stickyVisible ? (
        <div className="fixed inset-x-0 bottom-[calc(3.6rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-ink/10 bg-ivory px-4 py-2.5 lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-ink">{product.name}</p>
            <p className="text-sm text-muted">{formatPrice(product.price)}</p>
          </div>
          <button type="button" className="btn-primary shrink-0 px-5" onClick={buy}>
            {size ? `Ajouter, taille ${size}` : "Choisir la taille"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
