"use client";

import { useSyncExternalStore } from "react";
import { syncFavorite } from "@/lib/account";
import { metaAddToCart, metaAddToWishlist } from "@/lib/meta";
import { trackCart } from "@/lib/track";

export type CartLine = {
  slug: string;
  quantity: number;
  /** Absente seulement sur les paniers enregistrés avant l'ajout des tailles. */
  size?: string;
};

export const MAX_QUANTITY = 5;

export function lineKey(line: { slug: string; size?: string }) {
  return `${line.slug}::${line.size ?? ""}`;
}

const CART_KEY = "velora-cart";
const WISH_KEY = "velora-wishlist";

const SERVER_CART: CartLine[] = [];
const SERVER_WISH: string[] = [];

let cartSnapshot: CartLine[] = SERVER_CART;
let wishSnapshot: string[] = SERVER_WISH;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as { slug?: unknown; quantity?: unknown; size?: unknown };
  return (
    (line.size === undefined || typeof line.size === "string") &&
    typeof line.slug === "string" &&
    typeof line.quantity === "number" &&
    Number.isFinite(line.quantity) &&
    line.quantity > 0
  );
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;

  try {
    const cartRaw = localStorage.getItem(CART_KEY);
    const wishRaw = localStorage.getItem(WISH_KEY);

    if (cartRaw) {
      const parsed: unknown = JSON.parse(cartRaw);
      if (Array.isArray(parsed)) {
        cartSnapshot = parsed.filter(isCartLine);
      }
    }

    if (wishRaw) {
      const parsed: unknown = JSON.parse(wishRaw);
      if (Array.isArray(parsed)) {
        wishSnapshot = parsed.filter(
          (item): item is string => typeof item === "string",
        );
      }
    }
  } catch {
    cartSnapshot = [];
    wishSnapshot = [];
  }
}

function persist() {
  localStorage.setItem(CART_KEY, JSON.stringify(cartSnapshot));
  localStorage.setItem(WISH_KEY, JSON.stringify(wishSnapshot));
  emit();
}

export function subscribeShop(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getCartSnapshot() {
  hydrate();
  return cartSnapshot;
}

export function getWishSnapshot() {
  hydrate();
  return wishSnapshot;
}

export function getServerCartSnapshot() {
  return SERVER_CART;
}

export function getServerWishSnapshot() {
  return SERVER_WISH;
}

export function addToCart(slug: string, size: string) {
  hydrate();
  const key = lineKey({ slug, size });
  const existing = cartSnapshot.find((line) => lineKey(line) === key);
  if (existing && existing.quantity >= MAX_QUANTITY) return;
  cartSnapshot = existing
    ? cartSnapshot.map((line) =>
        lineKey(line) === key ? { ...line, quantity: line.quantity + 1 } : line,
      )
    : [...cartSnapshot, { slug, size, quantity: 1 }];
  persist();
  trackCart("add_cart", slug);
  void metaAddToCart(slug);
}

export function setQuantity(key: string, quantity: number) {
  hydrate();
  const target = cartSnapshot.find((line) => lineKey(line) === key);
  if (!target) return;
  const next = Math.min(quantity, MAX_QUANTITY);
  cartSnapshot =
    next <= 0
      ? cartSnapshot.filter((line) => lineKey(line) !== key)
      : cartSnapshot.map((line) =>
          lineKey(line) === key ? { ...line, quantity: next } : line,
        );
  persist();
  if (next > target.quantity) {
    trackCart("add_cart", target.slug);
    void metaAddToCart(target.slug, next - target.quantity);
  } else if (next < target.quantity) trackCart("remove_cart", target.slug);
}

/** Change la taille d'une ligne et la fusionne avec une ligne identique. */
export function setLineSize(key: string, size: string) {
  hydrate();
  const target = cartSnapshot.find((line) => lineKey(line) === key);
  if (!target || target.size === size) return;
  const nextKey = lineKey({ slug: target.slug, size });
  const twin = cartSnapshot.find((line) => lineKey(line) === nextKey);
  cartSnapshot = twin
    ? cartSnapshot
        .filter((line) => lineKey(line) !== key)
        .map((line) =>
          lineKey(line) === nextKey
            ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + target.quantity) }
            : line,
        )
    : cartSnapshot.map((line) => (lineKey(line) === key ? { ...line, size } : line));
  persist();
}

export function removeFromCart(key: string) {
  setQuantity(key, 0);
}
export function clearCart(options?: { track?: boolean }) {
  hydrate();
  const slugs = options?.track === false ? [] : cartSnapshot.map((line) => line.slug);
  cartSnapshot = [];
  persist();
  for (const slug of slugs) trackCart("remove_cart", slug);
}

export function replaceWishlist(slugs: string[]) {
  hydrate();
  wishSnapshot = [...new Set(slugs)];
  persist();
}

export function toggleWishlist(slug: string) {
  hydrate();
  wishSnapshot = wishSnapshot.includes(slug)
    ? wishSnapshot.filter((item) => item !== slug)
    : [...wishSnapshot, slug];
  persist();
  const wished = wishSnapshot.includes(slug);
  void syncFavorite(slug, wished);
  if (wished) void metaAddToWishlist(slug);
}

export function useCart() {
  return useSyncExternalStore(
    subscribeShop,
    getCartSnapshot,
    getServerCartSnapshot,
  );
}

export function useWishlist() {
  return useSyncExternalStore(
    subscribeShop,
    getWishSnapshot,
    getServerWishSnapshot,
  );
}
