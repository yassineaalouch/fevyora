"use client";

import { useSyncExternalStore } from "react";

let open = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function openCartDrawer() {
  open = true;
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
