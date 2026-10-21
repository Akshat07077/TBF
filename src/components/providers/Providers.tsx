"use client";

import { products as seedProducts } from "@/data/products";
import { useCatalogProducts } from "@/lib/catalogStore";
import { cartMath, lineId } from "@/lib/format";
import { playAddSound } from "@/lib/sound";
import type { CartLine, Frequency, PlacedOrder, PurchaseMode } from "@/types";
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";

const CART_KEY = "tbf-cart";
const ORDER_LIST_KEY = "tbf-orders";
const EMPTY_LINES: CartLine[] = [];
const EMPTY_ORDERS: PlacedOrder[] = [];

function storedList<T>(key: string, area: "local" | "session", empty: T[]) {
  let value = empty;
  let hydrated = false;
  const listeners = new Set<() => void>();
  const read = () => (area === "local" ? localStorage : sessionStorage);

  function hydrate() {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    try {
      const raw = read().getItem(key);
      if (raw) value = JSON.parse(raw) as T[];
    } catch {
      value = empty;
    }
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (!hydrated && typeof window !== "undefined") {
        queueMicrotask(() => {
          hydrate();
          listeners.forEach((item) => item());
        });
      }
      return () => listeners.delete(listener);
    },
    getSnapshot() {
      return value;
    },
    getServerSnapshot() {
      return empty;
    },
    update(recipe: (current: T[]) => T[]) {
      hydrate();
      value = recipe(value);
      read().setItem(key, JSON.stringify(value));
      listeners.forEach((listener) => listener());
    },
  };
}

const cartStore = storedList<CartLine>(CART_KEY, "local", EMPTY_LINES);
const orderStore = storedList<PlacedOrder>(ORDER_LIST_KEY, "session", EMPTY_ORDERS);

type AddInput = {
  productId: string;
  quantity?: number;
  mode?: PurchaseMode;
  frequency?: Frequency;
  deliveryDay?: string;
  startDate?: string;
  silent?: boolean;
};

type ToastItem = { id: string; message: string; href?: string; hrefLabel?: string };

type CartContextValue = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  summary: ReturnType<typeof cartMath> & {
    lines: Array<CartLine & { product: (typeof seedProducts)[number]; lineTotal: number }>;
  };
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (input: AddInput) => void;
  updateQty: (id: string, quantity: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
  toast: (message: string, link?: { href: string; label: string }) => void;
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
  saveOrder: (order: PlacedOrder) => void;
  lastOrder: PlacedOrder | null;
  pastOrders: PlacedOrder[];
};

const CartContext = createContext<CartContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const products = useCatalogProducts();
  const lines = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const pastOrders = useSyncExternalStore(orderStore.subscribe, orderStore.getSnapshot, orderStore.getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const lastOrder = pastOrders[0] ?? null;

  const toast = useCallback((message: string, link?: { href: string; label: string }) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, href: link?.href, hrefLabel: link?.label }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const addItem = useCallback(
    (input: AddInput) => {
      const product = products.find((item) => item.id === input.productId);
      if (!product || !product.available) {
        if (!input.silent) toast("That item is out of stock.");
        return;
      }
      const mode = input.mode ?? "once";
      const id = lineId({
        productId: input.productId,
        mode,
        frequency: input.frequency,
        deliveryDay: input.deliveryDay,
      });
      const quantity = Math.max(1, input.quantity ?? 1);
      cartStore.update((current) => {
        const existing = current.find((line) => line.id === id);
        if (existing) {
          return current.map((line) =>
            line.id === id ? { ...line, quantity: line.quantity + quantity } : line,
          );
        }
        return [
          ...current,
          {
            id,
            productId: input.productId,
            quantity,
            mode,
            frequency: input.frequency,
            deliveryDay: input.deliveryDay,
            startDate: input.startDate,
          },
        ];
      });
      if (!input.silent) {
        playAddSound();
        toast(
          mode === "subscribe" ? `${product.name} added as a subscription` : `${product.name} added to cart`,
          { href: "/cart", label: "View cart" },
        );
      }
    },
    [toast, products],
  );

  const updateQty = useCallback((id: string, quantity: number) => {
    cartStore.update((current) =>
      quantity <= 0 ? current.filter((line) => line.id !== id) : current.map((line) => (line.id === id ? { ...line, quantity } : line)),
    );
  }, []);

  const removeLine = useCallback((id: string) => {
    cartStore.update((current) => current.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => cartStore.update(() => []), []);

  const saveOrder = useCallback((order: PlacedOrder) => {
    orderStore.update((current) => [order, ...current].slice(0, 8));
    cartStore.update(() => []);
  }, []);

  const summary = useMemo(() => {
    const resolved = lines
      .map((line) => {
        const product = products.find((item) => item.id === line.productId);
        if (!product) return null;
        return { ...line, product, lineTotal: product.price * line.quantity };
      })
      .filter((line): line is CartLine & { product: ProductSafe; lineTotal: number } => Boolean(line));
    return { lines: resolved, ...cartMath(resolved) };
  }, [lines, products]);

  const value: CartContextValue = {
    lines,
    ready: true,
    count: summary.lines.reduce((sum, line) => sum + line.quantity, 0),
    summary,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    updateQty,
    removeLine,
    clear,
    toast,
    toasts,
    dismissToast: (id) => setToasts((current) => current.filter((item) => item.id !== id)),
    saveOrder,
    lastOrder,
    pastOrders,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex flex-col items-center gap-2 px-4">
        {toasts.map((item) => (
          <div
            key={item.id}
            className="toast-in pointer-events-auto flex max-w-md items-center gap-4 border border-line bg-ink px-4 py-3 text-sm text-cream shadow-lg"
            role="status"
          >
            <span>{item.message}</span>
            {item.href ? (
              <a href={item.href} className="shrink-0 text-gold-soft underline-offset-2 hover:underline">
                {item.hrefLabel}
              </a>
            ) : null}
          </div>
        ))}
      </div>
    </CartContext.Provider>
  );
}

type ProductSafe = (typeof seedProducts)[number];

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within Providers");
  return value;
}
