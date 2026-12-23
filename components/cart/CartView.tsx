"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { LineSize } from "@/components/cart/LineSize";
import { OrderForm, type PlacedOrder } from "@/components/cart/OrderForm";
import { FillImage } from "@/components/catalog/FillImage";
import { apiBase } from "@/lib/api";
import { COUPON_LIMIT_MESSAGE, couponUsesExhausted, rememberCouponUse } from "@/lib/coupons";
import { formatPrice } from "@/lib/format";
import { productHref, useLiveProducts } from "@/lib/live";
import { metaInitiateCheckout } from "@/lib/meta";
import { MAX_QUANTITY, clearCart, lineKey, removeFromCart, setQuantity, useCart } from "@/lib/shop";

type Confirmation = PlacedOrder & {
  items: { key: string; name: string; size?: string; quantity: number }[];
};

export function CartView() {
  const cart = useCart();
  const catalog = useLiveProducts();
  const [placed, setPlaced] = useState<Confirmation | null>(null);
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<{ code: string; discount: number; subtotal: number } | null>(null);
  const [couponMessage, setCouponMessage] = useState("");
  const checkoutSent = useRef(false);
  const lines = cart
    .map((line) => {
      const product = catalog.find((item) => item.slug === line.slug);
      return product ? { ...line, key: lineKey(line), product } : null;
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  // Une remise calculée sur un ancien sous-total n'est plus valable.
  const discount = applied && applied.subtotal === total ? applied.discount : 0;
  const missingSize = lines.some((line) => !line.size);

  useEffect(() => {
    if (checkoutSent.current || lines.length === 0) return;
    checkoutSent.current = true;
    metaInitiateCheckout(
      lines.map((line) => ({ slug: line.slug, quantity: line.quantity, price: line.product.price })),
    );
  }, [lines]);

  if (placed) return <OrderConfirmation order={placed} />;

  if (lines.length === 0) {
    return (
      <div className="border-y border-ink/10 py-16 text-center">
        <h2 className="font-serif text-3xl text-ink">Votre panier est vide</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Les pièces que vous choisissez apparaîtront ici.
        </p>
        <Link href="/boutique" className="btn-primary mt-8">
          Découvrir la boutique
        </Link>
      </div>
    );
  }

  const applyCoupon = async () => {
    const code = coupon.trim().toUpperCase();
    setCouponMessage("");
    if (!code) return;
    if (applied?.code === code && applied.subtotal === total) {
      setCouponMessage("Code appliqué.");
      return;
    }
    setApplied(null);
    if (couponUsesExhausted(code)) {
      setCouponMessage(COUPON_LIMIT_MESSAGE);
      return;
    }
    try {
      const response = await fetch(`${apiBase()}/coupons/quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal: total }),
      });
      const payload = (await response.json()) as { error?: string; discount?: number };
      if (!response.ok || !payload.discount) {
        setCouponMessage(payload.error || "Ce code n'est pas valide.");
        return;
      }
      rememberCouponUse(code);
      setApplied({ code, discount: payload.discount, subtotal: total });
      setCouponMessage("Code appliqué.");
    } catch {
      setCouponMessage("Le code n'a pas pu être vérifié.");
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14">
      <ul className="min-w-0 divide-y divide-ink/10 border-y border-ink/10">
        {lines.map((line) => (
          <li key={line.key} className="flex gap-4 py-5">
            <Link
              href={productHref(line.slug)}
              className="relative h-32 w-24 shrink-0 overflow-hidden rounded-[6px] bg-beige"
            >
              <FillImage src={line.product.image} alt="" sizes="96px" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-serif text-xl leading-tight sm:text-2xl">
                    <Link href={productHref(line.slug)}>{line.product.name}</Link>
                  </h2>
                  <LineSize lineKey={line.key} size={line.size} product={line.product} />
                </div>
                <button
                  type="button"
                  aria-label={`Retirer ${line.product.name}`}
                  onClick={() => removeFromCart(line.key)}
                  className="grid h-11 w-11 shrink-0 place-items-center text-muted hover:text-burgundy"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <div className="inline-flex items-center rounded-[6px] border border-ink/15">
                  <button
                    type="button"
                    aria-label="Diminuer la quantité"
                    className="grid h-11 w-11 place-items-center"
                    onClick={() => setQuantity(line.key, line.quantity - 1)}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm tabular-nums">{line.quantity}</span>
                  <button
                    type="button"
                    aria-label="Augmenter la quantité"
                    disabled={line.quantity >= MAX_QUANTITY}
                    className="grid h-11 w-11 place-items-center disabled:opacity-30"
                    onClick={() => setQuantity(line.key, line.quantity + 1)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-sm whitespace-nowrap">{formatPrice(line.product.price * line.quantity)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit min-w-0 rounded-[10px] bg-ivory p-5 sm:p-7">
        <h2 className="font-serif text-2xl">Votre commande</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Sous-total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Livraison</dt>
            <dd>Gratuite</dd>
          </div>
          {discount > 0 ? (
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Code promo</dt>
              <dd>-{formatPrice(discount)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4 border-t border-ink/10 pt-3 text-base font-medium">
            <dt>À payer à la livraison</dt>
            <dd className="whitespace-nowrap">{formatPrice(Math.max(0, total - discount))}</dd>
          </div>
        </dl>

        <OrderForm
          lines={lines.map((line) => ({ slug: line.slug, quantity: line.quantity, size: line.size }))}
          coupon={discount > 0 ? applied?.code : undefined}
          value={Math.max(0, total - discount)}
          blocked={missingSize ? "Choisissez une taille pour chaque pièce avant de commander." : ""}
          onSuccess={(order) => {
            setPlaced({
              ...order,
              items: lines.map((line) => ({
                key: line.key,
                name: line.product.name,
                size: line.size,
                quantity: line.quantity,
              })),
            });
            clearCart({ track: false });
            window.scrollTo({ top: 0 });
          }}
        />

        <details className="mt-5 border-t border-ink/10 pt-4">
          <summary className="cursor-pointer text-sm text-ink">J&apos;ai un code promo</summary>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void applyCoupon();
            }}
          >
            <label className="sr-only" htmlFor="coupon">
              Code promo
            </label>
            <input
              id="coupon"
              value={coupon}
              onChange={(event) => setCoupon(event.target.value.toUpperCase())}
              className="field min-w-0 flex-1 uppercase"
            />
            <button type="submit" className="btn-secondary shrink-0 px-4">
              Appliquer
            </button>
          </form>
        </details>
        <p role="status" className="mt-2 text-xs text-muted">
          {applied && discount === 0 ? "Le panier a changé : appliquez le code à nouveau." : couponMessage}
        </p>
      </aside>
    </div>
  );
}

function OrderConfirmation({ order }: { order: Confirmation }) {
  return (
    <div role="status" className="mx-auto max-w-xl rounded-[10px] bg-ivory px-6 py-10 text-center sm:px-10">
      <Check className="mx-auto h-8 w-8 text-burgundy" strokeWidth={1.4} aria-hidden="true" />
      <h2 className="mt-4 font-serif text-4xl text-ink">Merci, {order.firstName}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Votre commande est enregistrée. Nous vous appelons au {order.phone} pour la confirmer avant l&apos;envoi.
      </p>
      <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-left text-sm">
        {order.items.map((item) => (
          <li key={item.key} className="flex justify-between gap-4 py-3">
            <span>{item.name}</span>
            <span className="shrink-0 text-muted">
              Taille {item.size} × {item.quantity}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between text-sm font-medium">
        <span>À payer à la livraison</span>
        <span>{formatPrice(order.total)}</span>
      </p>
      {order.id ? (
        <p className="mt-2 text-left text-xs text-muted">Référence {order.id.slice(0, 8).toUpperCase()}</p>
      ) : null}
      <Link href="/boutique" className="btn-primary mt-8">
        Continuer vos achats
      </Link>
    </div>
  );
}
