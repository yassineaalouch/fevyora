"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { LineSize } from "@/components/cart/LineSize";
import { FillImage } from "@/components/catalog/FillImage";
import { closeCartDrawer, useCartDrawerOpen } from "@/lib/cart-ui";
import { formatPrice } from "@/lib/format";
import { productHref, useLiveProducts } from "@/lib/live";
import { MAX_QUANTITY, lineKey, removeFromCart, setQuantity, useCart } from "@/lib/shop";

const slideEase = "cubic-bezier(0.22, 1, 0.36, 1)";

export function CartDrawer() {
  const open = useCartDrawerOpen();
  const cart = useCart();
  const catalog = useLiveProducts();
  const closeRef = useRef<HTMLButtonElement>(null);

  const lines = cart
    .map((line) => {
      const product = catalog.find((item) => item.slug === line.slug);
      return product ? { ...line, key: lineKey(line), product } : null;
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 420);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCartDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      role="dialog"
      aria-modal={open}
      aria-label="Panier"
      inert={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-400 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionTimingFunction: slideEase }}
        aria-label="Fermer le panier"
        onClick={closeCartDrawer}
      />
      <div
        className={`absolute inset-y-0 right-0 flex w-[min(100%,24rem)] flex-col bg-cream text-ink transition-transform duration-400 will-change-transform ${
          open ? "translate-x-0 shadow-2xl" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: slideEase }}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <div>
            <p className="font-serif text-2xl">Panier</p>
            <p className="mt-0.5 text-xs text-muted">
              {count === 0
                ? "Aucun article"
                : `${count} article${count > 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-ivory"
            aria-label="Fermer le panier"
            onClick={closeCartDrawer}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="h-8 w-8 text-ink/25" strokeWidth={1.4} />
            <p className="mt-4 font-serif text-2xl">Votre panier est vide</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Les pièces que vous choisissez apparaîtront ici.
            </p>
            <Link
              href="/boutique"
              onClick={closeCartDrawer}
              className="mt-6 inline-flex rounded-[6px] bg-burgundy px-5 py-2.5 text-sm text-ivory transition hover:bg-wine"
            >
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3 border-b border-ink/10 py-4">
                  <Link
                    href={productHref(line.slug)}
                    onClick={closeCartDrawer}
                    className="relative h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-[6px] bg-beige"
                  >
                    <FillImage src={line.product.image} alt="" sizes="72px" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate font-serif text-lg leading-tight">
                          <Link href={productHref(line.slug)} onClick={closeCartDrawer}>
                            {line.product.name}
                          </Link>
                        </h2>
                        <LineSize lineKey={line.key} size={line.size} product={line.product} />
                      </div>
                      <button
                        type="button"
                        aria-label={`Retirer ${line.product.name}`}
                        onClick={() => removeFromCart(line.key)}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-ivory hover:text-burgundy"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-[6px] border border-ink/15">
                        <button
                          type="button"
                          aria-label="Diminuer la quantité"
                          className="grid h-8 w-8 place-items-center"
                          onClick={() => setQuantity(line.key, line.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-sm tabular-nums">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label="Augmenter la quantité"
                          className="grid h-8 w-8 place-items-center"
                          disabled={line.quantity >= MAX_QUANTITY}
                          onClick={() => setQuantity(line.key, line.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm">{formatPrice(line.product.price * line.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/10 bg-ivory px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <p className="flex items-center justify-between text-sm">
                <span className="text-muted">Sous-total</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </p>
              <p className="mt-1 text-xs text-muted">Livraison gratuite, paiement à la livraison.</p>
              <Link
                href="/panier"
                onClick={closeCartDrawer}
                className="btn-primary mt-4 w-full"
              >
                Commander
              </Link>
              <button
                type="button"
                onClick={closeCartDrawer}
                className="mt-2 flex h-10 w-full items-center justify-center text-sm text-muted transition hover:text-ink"
              >
                Continuer vos achats
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
