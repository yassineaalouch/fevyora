"use client";

import { apiBase } from "@/lib/api";
import { loadCatalog } from "@/lib/live";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1673954704511898";

const FBC_KEY = "fevyora-fbc";

type MetaValue = string | number | string[] | Array<{ id: string; quantity: number }>;

export type MetaCustomData = Record<string, MetaValue>;

export type MetaUserHint = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  city?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function cookie(name: string) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=7776000; SameSite=Lax`;
}

export function captureMetaClickIds() {
  if (typeof window === "undefined") return;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbclid) return;
  const fbc = `fb.1.${Date.now()}.${fbclid}`;
  writeCookie("_fbc", fbc);
  localStorage.setItem(FBC_KEY, fbc);
}

export function metaBrowserIds() {
  if (typeof window === "undefined") return { fbp: "", fbc: "" };
  return {
    fbp: cookie("_fbp"),
    fbc: cookie("_fbc") || localStorage.getItem(FBC_KEY) || "",
  };
}

function eventId() {
  return crypto.randomUUID();
}

const pendingPixel: Array<() => void> = [];

function flushPixel() {
  if (typeof window.fbq !== "function") return;
  while (pendingPixel.length > 0) pendingPixel.shift()?.();
}

function withPixel(run: () => void) {
  if (typeof window === "undefined") return;
  if (typeof window.fbq === "function") {
    run();
    return;
  }
  pendingPixel.push(run);
  window.setTimeout(flushPixel, 50);
  window.setTimeout(flushPixel, 300);
  window.setTimeout(flushPixel, 1200);
}

function sendServerEvent(payload: {
  eventName: string;
  eventId: string;
  customData?: MetaCustomData;
  user?: MetaUserHint;
}) {
  const { fbp, fbc } = metaBrowserIds();
  fetch(`${apiBase()}/meta`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName: payload.eventName,
      eventId: payload.eventId,
      eventSourceUrl: window.location.href,
      fbp,
      fbc,
      customData: payload.customData ?? {},
      user: payload.user ?? {},
    }),
    keepalive: true,
  }).catch(() => undefined);
}

export function metaTrack(eventName: string, customData?: MetaCustomData, user?: MetaUserHint) {
  if (typeof window === "undefined") return "";
  const id = eventId();
  withPixel(() => window.fbq?.("track", eventName, customData ?? {}, { eventID: id }));
  sendServerEvent({ eventName, eventId: id, customData, user });
  return id;
}

export function metaPageView() {
  metaTrack("PageView");
}

let lastViewSlug = "";

export function metaViewContent(product: { slug: string; name: string; price: number; collection?: string }) {
  if (lastViewSlug === product.slug) return;
  lastViewSlug = product.slug;
  metaTrack("ViewContent", {
    content_ids: [product.slug],
    content_name: product.name,
    content_type: "product",
    content_category: product.collection ?? "",
    value: product.price,
    currency: "MAD",
  });
}

export function metaViewCategory(name: string, slugs: string[]) {
  metaTrack("ViewContent", {
    content_ids: slugs,
    content_name: name,
    content_type: "product_group",
    content_category: name,
    currency: "MAD",
  });
}

export async function metaAddToCart(slug: string, quantity = 1) {
  const catalog = await loadCatalog().catch(() => []);
  const product = catalog.find((item) => item.slug === slug);
  metaTrack("AddToCart", {
    content_ids: [slug],
    content_name: product?.name ?? slug,
    content_type: "product",
    contents: [{ id: slug, quantity }],
    value: (product?.price ?? 0) * quantity,
    currency: "MAD",
  });
}

export async function metaAddToWishlist(slug: string) {
  const catalog = await loadCatalog().catch(() => []);
  const product = catalog.find((item) => item.slug === slug);
  metaTrack("AddToWishlist", {
    content_ids: [slug],
    content_name: product?.name ?? slug,
    content_type: "product",
    value: product?.price ?? 0,
    currency: "MAD",
  });
}

let lastSearch = "";

export function metaSearch(query: string) {
  const value = query.trim();
  if (!value || lastSearch === value) return;
  lastSearch = value;
  metaTrack("Search", { search_string: value });
}

export function metaInitiateCheckout(lines: { slug: string; quantity: number; price: number }[]) {
  if (lines.length === 0) return;
  metaTrack("InitiateCheckout", {
    content_ids: lines.map((line) => line.slug),
    contents: lines.map((line) => ({ id: line.slug, quantity: line.quantity })),
    num_items: lines.reduce((sum, line) => sum + line.quantity, 0),
    value: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    currency: "MAD",
  });
}

export function metaAddPaymentInfo(value: number) {
  metaTrack("AddPaymentInfo", {
    currency: "MAD",
    value,
  });
}

export function metaPurchase(input: {
  eventId: string;
  value: number;
  items: { slug: string; quantity: number }[];
}) {
  if (typeof window === "undefined") return;
  withPixel(() =>
    window.fbq?.(
      "track",
      "Purchase",
      {
        content_ids: input.items.map((item) => item.slug),
        contents: input.items.map((item) => ({ id: item.slug, quantity: item.quantity })),
        num_items: input.items.reduce((sum, item) => sum + item.quantity, 0),
        value: input.value,
        currency: "MAD",
      },
      { eventID: input.eventId },
    ),
  );
}

export function newMetaEventId() {
  return eventId();
}
