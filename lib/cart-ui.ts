"use client";

import { useSyncExternalStore } from "react";

let open = false;
let quickAddSlug: string | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function openCartDrawer() {
  open = true;
  quickAddSlug = null;
  emit();
}

export function closeCartDrawer() {
  open = false;
  emit();
}

export function toggleCartDrawer() {
  open = !open;
  emit();
}

/** Ouvre le choix de la taille avant l'ajout au panier. */
export function openQuickAdd(slug: string) {
  quickAddSlug = slug;
  emit();
}

export function closeQuickAdd() {
  quickAddSlug = null;
  emit();
}

export function subscribeCartUi(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getCartDrawerOpen() {
  return open;
}

export function useCartDrawerOpen() {
  return useSyncExternalStore(subscribeCartUi, getCartDrawerOpen, () => false);
}

export function useQuickAddSlug() {
  return useSyncExternalStore(subscribeCartUi, () => quickAddSlug, () => null);
}
