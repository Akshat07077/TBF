"use client";

import { useCallback, useSyncExternalStore } from "react";

const WISHLIST_KEY = "tbf-wishlist";

let ids: string[] = [];
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function persist() {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota / private mode
  }
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) ids = parsed.filter((id) => typeof id === "string");
    }
  } catch {
    ids = [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated && typeof window !== "undefined") {
    queueMicrotask(() => {
      hydrate();
      emit();
    });
  }
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return ids;
}

const EMPTY: string[] = [];

function getServerSnapshot() {
  return EMPTY;
}

export function useWishlistIds() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useWishlist() {
  const wishlistIds = useWishlistIds();

  const has = useCallback((productId: string) => wishlistIds.includes(productId), [wishlistIds]);

  const toggle = useCallback((productId: string) => {
    hydrate();
    ids = ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId];
    persist();
    emit();
  }, []);

  const remove = useCallback((productId: string) => {
    hydrate();
    ids = ids.filter((id) => id !== productId);
    persist();
    emit();
  }, []);

  const clear = useCallback(() => {
    hydrate();
    ids = [];
    persist();
    emit();
  }, []);

  return { ids: wishlistIds, count: wishlistIds.length, has, toggle, remove, clear };
}
