"use client";

import { products as seedProducts } from "@/data/products";
import type { Product } from "@/types";
import { useCallback, useSyncExternalStore } from "react";

export const CATALOG_KEY = "tbf-cms-catalog-v2";

let value: Product[] = seedProducts;
let hydrated = false;
const listeners = new Set<() => void>();

export function stockStatus(stock: number): "In stock" | "Low" | "Out" {
  if (stock <= 0) return "Out";
  if (stock < 20) return "Low";
  return "In stock";
}

function normalize(list: Product[]): Product[] {
  return list.map((item) => {
    const seed = seedProducts.find((p) => p.id === item.id);
    const stock = Number.isFinite(item.stock) ? Math.max(0, Math.floor(item.stock)) : (seed?.stock ?? 50);
    return { ...item, stock, available: stock <= 0 ? false : item.available };
  });
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(CATALOG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Product[];
      if (Array.isArray(parsed)) value = normalize(parsed);
    }
  } catch {
    value = seedProducts;
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated && typeof window !== "undefined") {
    queueMicrotask(() => {
      hydrate();
      emit();
    });
  }
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return value;
}

function getServerSnapshot() {
  return seedProducts;
}

function update(recipe: (current: Product[]) => Product[]) {
  hydrate();
  value = normalize(recipe(value));
  try {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(value));
  } catch {
    // Storage full/blocked — keep in-memory catalog for this session.
  }
  emit();
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function uniqueSlug(base: string, list: Product[], excludeId?: string) {
  const clean = slugify(base) || "product";
  let candidate = clean;
  let n = 2;
  while (list.some((item) => item.slug === candidate && item.id !== excludeId)) {
    candidate = `${clean}-${n}`;
    n += 1;
  }
  return candidate;
}

export function useCatalogProducts() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCatalog() {
  const products = useCatalogProducts();

  const addProduct = useCallback((draft: Omit<Product, "id">) => {
    let created: Product | null = null;
    update((current) => {
      created = {
        ...draft,
        id: `p-${Date.now().toString(36)}`,
        slug: uniqueSlug(draft.slug || draft.name, current),
      };
      return [created, ...current];
    });
    return created as unknown as Product;
  }, []);

  const updateProduct = useCallback((id: string, patch: Partial<Product>) => {
    update((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...patch };
        if (patch.slug || patch.name) next.slug = uniqueSlug(next.slug || next.name, current, id);
        return next;
      }),
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    update((current) => current.filter((item) => item.id !== id));
  }, []);

  const duplicateProduct = useCallback((id: string) => {
    update((current) => {
      const source = current.find((item) => item.id === id);
      if (!source) return current;
      const copy: Product = {
        ...source,
        id: `p-${Date.now().toString(36)}`,
        name: `${source.name} (Copy)`,
        slug: uniqueSlug(`${source.slug}-copy`, current),
        featured: false,
      };
      const index = current.findIndex((item) => item.id === id);
      const next = [...current];
      next.splice(index + 1, 0, copy);
      return next;
    });
  }, []);

  const resetCatalog = useCallback(() => {
    update(() => seedProducts);
  }, []);

  const replaceCatalog = useCallback((next: Product[]) => {
    update(() => next);
  }, []);

  const adjustStock = useCallback((id: string, delta: number) => {
    update((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const stock = Math.max(0, item.stock + delta);
        return { ...item, stock, available: stock <= 0 ? false : item.available };
      }),
    );
  }, []);

  const setStock = useCallback((id: string, stock: number) => {
    update((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const next = Math.max(0, Math.floor(stock) || 0);
        return { ...item, stock: next, available: next <= 0 ? false : item.available };
      }),
    );
  }, []);

  return { products, addProduct, updateProduct, deleteProduct, duplicateProduct, resetCatalog, replaceCatalog, adjustStock, setStock };
}

/** Non-hook access for callbacks (cart, toasts). Returns last known / hydrated list. */
export function catalogSnapshot() {
  hydrate();
  return value;
}
