"use client";

import { products as seedProducts } from "@/data/products";
import { useCatalogProducts } from "@/lib/catalogStore";
import { cartMath, lineId } from "@/lib/format";
import { productSizeVariants, variantPrice } from "@/lib/productVariants";
import { playAddSound } from "@/lib/sound";
import type { CartLine, Frequency, PlacedOrder, Product, PurchaseMode } from "@/types";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type AddInput = {
  productId: string;
  quantity?: number;
  mode?: PurchaseMode;
  frequency?: Frequency;
  deliveryDay?: string;
  startDate?: string;
  silent?: boolean;
  /** Size variant id to add. Defaults to "1l". */
  sizeId?: string;
};

type ToastItem = { id: string; message: string; href?: string; hrefLabel?: string };

type CartContextValue = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  summary: ReturnType<typeof cartMath> & {
    lines: Array<CartLine & { product: Product; lineTotal: number }>;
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
  placeOrderRemote: (payload: {
    customerName: string;
    phone: string;
    email?: string;
    addressLine: string;
    area?: string;
    city: string;
    pincode: string;
    payment: PlacedOrder["payment"];
  }) => Promise<PlacedOrder>;
  lastOrder: PlacedOrder | null;
  pastOrders: PlacedOrder[];
};

const CartContext = createContext<CartContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const products = useCatalogProducts();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [pastOrders, setPastOrders] = useState<PlacedOrder[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const lastOrder = pastOrders[0] ?? null;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [cartRes, ordersRes] = await Promise.all([
          fetch("/api/cart", { cache: "no-store" }),
          fetch("/api/orders", { cache: "no-store" }),
        ]);
        if (cartRes.ok) {
          const data = (await cartRes.json()) as { lines: CartLine[] };
          if (!cancelled) setLines(data.lines ?? []);
        }
        if (ordersRes.ok) {
          const data = (await ordersRes.json()) as { orders: PlacedOrder[] };
          if (!cancelled && Array.isArray(data.orders) && data.orders.length) {
            setPastOrders(data.orders);
          } else {
            try {
              const raw = sessionStorage.getItem("tbf-orders");
              if (raw && !cancelled) setPastOrders(JSON.parse(raw) as PlacedOrder[]);
            } catch {
              // ignore
            }
          }
        }
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toast = useCallback((message: string, link?: { href: string; label: string }) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, href: link?.href, hrefLabel: link?.label }]);
    setTimeout(() => {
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
      const sizeId = input.sizeId ?? "1l";

      // Compute the variant-adjusted unit price
      const variants = productSizeVariants(product);
      const variant = variants.find((v) => v.id === sizeId) ?? variants.find((v) => v.id === "1l") ?? variants[0]!;
      const unitPrice = variantPrice(product.price, variant);

      const id = lineId({
        productId: input.productId,
        mode,
        frequency: input.frequency,
        deliveryDay: input.deliveryDay,
        sizeId,
      });
      const quantity = Math.max(1, input.quantity ?? 1);

      setLines((current) => {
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
            sizeId,
            unitPrice,
          },
        ];
      });

      void fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: input.productId,
          quantity,
          mode,
          frequency: input.frequency,
          deliveryDay: input.deliveryDay,
          startDate: input.startDate,
        }),
      })
        .then(async (res) => {
          if (!res.ok) throw new Error("cart");
          const data = (await res.json()) as { lines: CartLine[] };
          // Re-attach sizeId and unitPrice that the server doesn't know about.
          // Match by productId+mode+frequency+deliveryDay (the server key).
          setLines((current) =>
            data.lines.map((serverLine) => {
              const existing = current.find(
                (c) =>
                  c.productId === serverLine.productId &&
                  c.mode === serverLine.mode &&
                  (c.frequency ?? "") === (serverLine.frequency ?? "") &&
                  (c.deliveryDay ?? "") === (serverLine.deliveryDay ?? ""),
              );
              return existing
                ? { ...serverLine, id: existing.id, sizeId: existing.sizeId, unitPrice: existing.unitPrice }
                : serverLine;
            }),
          );
        })
        .catch(() => {
          if (!input.silent) toast("Could not sync cart. Try again.");
        });

      if (!input.silent) {
        playAddSound();
        toast(
          mode === "subscribe"
            ? `${product.name} (${variant.label}) added as a subscription`
            : `${product.name} (${variant.label}) added to cart`,
          { href: "/cart", label: "View cart" },
        );
      }
    },
    [toast, products],
  );

  const updateQty = useCallback((id: string, quantity: number) => {
    const line = lines.find((item) => item.id === id);
    if (!line) return;
    setLines((current) =>
      quantity <= 0 ? current.filter((row) => row.id !== id) : current.map((row) => (row.id === id ? { ...row, quantity } : row)),
    );
    if (quantity <= 0) {
      void fetch("/api/cart/item", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: line.productId,
          mode: line.mode,
          frequency: line.frequency,
          deliveryDay: line.deliveryDay,
        }),
      }).then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { lines: CartLine[] };
        setLines(data.lines);
      });
      return;
    }
    void fetch("/api/cart/item", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: line.productId,
        quantity,
        mode: line.mode,
        frequency: line.frequency,
        deliveryDay: line.deliveryDay,
        startDate: line.startDate,
      }),
    }).then(async (res) => {
      if (!res.ok) return;
      const data = (await res.json()) as { lines: CartLine[] };
      setLines(data.lines);
    });
  }, [lines]);

  const removeLine = useCallback((id: string) => {
    const line = lines.find((item) => item.id === id);
    if (!line) return;
    setLines((current) => current.filter((row) => row.id !== id));
    void fetch("/api/cart/item", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: line.productId,
        mode: line.mode,
        frequency: line.frequency,
        deliveryDay: line.deliveryDay,
      }),
    }).then(async (res) => {
      if (!res.ok) return;
      const data = (await res.json()) as { lines: CartLine[] };
      setLines(data.lines);
    });
  }, [lines]);

  const clear = useCallback(() => {
    setLines([]);
    void fetch("/api/cart", { method: "DELETE" });
  }, []);

  const saveOrder = useCallback((order: PlacedOrder) => {
    setPastOrders((current) => {
      const next = [order, ...current].slice(0, 8);
      try {
        sessionStorage.setItem("tbf-orders", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setLines([]);
  }, []);

  const placeOrderRemote = useCallback(async (payload: {
    customerName: string;
    phone: string;
    email?: string;
    addressLine: string;
    area?: string;
    city: string;
    pincode: string;
    payment: PlacedOrder["payment"];
  }) => {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { order?: PlacedOrder; error?: string };
    if (!res.ok || !data.order) throw new Error(data.error || "Could not place order");
    saveOrder(data.order);
    return data.order;
  }, [saveOrder]);

  const summary = useMemo(() => {
    const resolved = lines
      .map((line) => {
        const product = products.find((item) => item.id === line.productId) ?? seedProducts.find((item) => item.id === line.productId);
        if (!product) return null;
        // Use the stored variant unit price; fall back to base product price for
        // lines loaded from the server (which don't carry sizeId yet).
        const unitPrice = line.unitPrice ?? product.price;
        const lineTotal = unitPrice * line.quantity;
        return { ...line, product, lineTotal };
      })
      .filter((line): line is CartLine & { product: Product; lineTotal: number } => Boolean(line));
    return { lines: resolved, ...cartMath(resolved) };
  }, [lines, products]);

  const value: CartContextValue = {
    lines,
    ready,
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
    placeOrderRemote,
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

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within Providers");
  return value;
}
