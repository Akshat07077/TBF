"use client";

import { products as seedProducts } from "@/data/products";
import type { Product } from "@/types";
import { useCallback, useSyncExternalStore } from "react";

export const CATALOG_KEY = "tbf-cms-catalog-v3";

let value: Product[] = seedProducts;
let hydrated = false;
let syncing = false;
const listeners = new Set<() => void>();

export function stockStatus(stock: number): "In stock" | "Low" | "Out" {
  if (stock <= 0) return "Out";
  if (stock < 20) return "Low";
  return "In stock";
}

function emit() {
  listeners.forEach((listener) => listener());
}

function setValue(next: Product[]) {
  value = next;
  emit();
}

async function refreshFromApi() {
  if (syncing) return;
  syncing = true;
  try {
    const res = await fetch("/api/products", { cache: "no-store" });
    if (!res.ok) return;
    const data = (await res.json()) as { products: Product[] };
    if (Array.isArray(data.products)) setValue(data.products);
  } catch {
    // Keep seed / last known catalog offline.
  } finally {
    syncing = false;
  }
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  void refreshFromApi();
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

  const addProduct = useCallback(async (draft: Omit<Product, "id">) => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...draft,
        slug: uniqueSlug(draft.slug || draft.name, value),
      }),
    });
    if (!res.ok) throw new Error("Could not create product");
    const data = (await res.json()) as { product: Product };
    setValue([data.product, ...value.filter((item) => item.id !== data.product.id)]);
    return data.product;
  }, []);

  const updateProduct = useCallback(async (id: string, patch: Partial<Product>) => {
    const current = value.find((item) => item.id === id);
    if (!current) return;
    const next = { ...current, ...patch };
    if (patch.slug || patch.name) next.slug = uniqueSlug(next.slug || next.name, value, id);
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (!res.ok) throw new Error("Could not update product");
    const data = (await res.json()) as { product: Product };
    setValue(value.map((item) => (item.id === id ? data.product : item)));
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Could not delete product");
    setValue(value.filter((item) => item.id !== id));
  }, []);

  const duplicateProduct = useCallback(async (id: string) => {
    const source = value.find((item) => item.id === id);
    if (!source) return;
    const { id: _id, ...rest } = source;
    await addProduct({
      ...rest,
      name: `${source.name} (Copy)`,
      slug: uniqueSlug(`${source.slug}-copy`, value),
      featured: false,
    });
  }, [addProduct]);

  const resetCatalog = useCallback(async () => {
    await refreshFromApi();
  }, []);

  const replaceCatalog = useCallback(async (next: Product[]) => {
    for (const product of next) {
      const exists = value.some((item) => item.id === product.id);
      if (exists) {
        await fetch(`/api/products/${product.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
      }
    }
    await refreshFromApi();
  }, []);

  const adjustStock = useCallback(async (id: string, delta: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stockDelta: delta }),
    });
    if (!res.ok) throw new Error("Could not adjust stock");
    const data = (await res.json()) as { product: Product };
    setValue(value.map((item) => (item.id === id ? data.product : item)));
  }, []);

  const setStock = useCallback(async (id: string, stock: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock: Math.max(0, Math.floor(stock) || 0) }),
    });
    if (!res.ok) throw new Error("Could not set stock");
    const data = (await res.json()) as { product: Product };
    setValue(value.map((item) => (item.id === id ? data.product : item)));
  }, []);

  return { products, addProduct, updateProduct, deleteProduct, duplicateProduct, resetCatalog, replaceCatalog, adjustStock, setStock };
}

/** Non-hook access for callbacks (cart, toasts). Returns last known / hydrated list. */
export function catalogSnapshot() {
  hydrate();
  return value;
}
