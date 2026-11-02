"use client";

import type {
  AdminCoupon,
  AdminCustomer,
  AdminOrder,
  AdminProduct,
  AdminSubscription,
  OrderStatus,
  SubscriptionStatus,
} from "@/types";
import { useCatalogProducts } from "@/lib/catalogStore";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Area = { id: string; name: string; window: string; active: boolean };

type AdminState = {
  orders: AdminOrder[];
  subscriptions: AdminSubscription[];
  customers: AdminCustomer[];
  coupons: AdminCoupon[];
  products: AdminProduct[];
  areas: Area[];
  ready: boolean;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  setSubscriptionStatus: (id: string, status: SubscriptionStatus) => void;
  patchSubscription: (id: string, patch: Partial<AdminSubscription>) => void;
  setCouponStatus: (id: string, status: AdminCoupon["status"]) => void;
  adjustStock: (id: string, delta: number) => void;
  addProduct: (product: Omit<AdminProduct, "id" | "status">) => void;
  updateProduct: (id: string, patch: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  toggleArea: (id: string) => void;
  stats: {
    orders: number;
    revenue: number;
    activeSubscriptions: number;
    customers: number;
    products: number;
  };
};

const AdminContext = createContext<AdminState | null>(null);

function stockStatus(stock: number): AdminProduct["status"] {
  if (stock <= 0) return "Out";
  if (stock < 20) return "Low";
  return "In stock";
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const catalog = useCatalogProducts();
  const [ready, setReady] = useState(false);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [subscriptions, setSubscriptions] = useState<AdminSubscription[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [coupons, setCoupons] = useState<AdminCoupon[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/dashboard", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data.orders ?? []);
      setSubscriptions(data.subscriptions ?? []);
      setCustomers(data.customers ?? []);
      setCoupons(data.coupons ?? []);
      setProducts(data.products ?? []);
      setAreas(data.areas ?? []);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setProducts(
      catalog.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        unit: product.unit,
        stock: product.stock,
        status: stockStatus(product.stock),
      })),
    );
  }, [catalog]);

  const value = useMemo<AdminState>(() => {
    const revenue = orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.amount, 0);
    return {
      orders,
      subscriptions,
      customers,
      coupons,
      products,
      areas,
      ready,
      stats: {
        orders: orders.length,
        revenue,
        activeSubscriptions: subscriptions.filter((item) => item.status === "Active").length,
        customers: customers.length,
        products: catalog.length,
      },
      setOrderStatus: (id, status) => {
        setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
        void fetch(`/api/admin/orders/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
      },
      setSubscriptionStatus: (id, status) => {
        setSubscriptions((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
        void fetch(`/api/admin/subscriptions/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
      },
      patchSubscription: (id, patch) => {
        setSubscriptions((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
        void fetch(`/api/admin/subscriptions/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
      },
      setCouponStatus: (id, status) => {
        setCoupons((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
        void fetch(`/api/admin/coupons/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
      },
      adjustStock: (id, delta) => {
        setProducts((current) =>
          current.map((item) => {
            if (item.id !== id) return item;
            const stock = Math.max(0, item.stock + delta);
            return { ...item, stock, status: stockStatus(stock) };
          }),
        );
        void fetch(`/api/products/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stockDelta: delta }),
        });
      },
      addProduct: (product) =>
        setProducts((current) => [
          { ...product, id: `new-${Date.now()}`, status: stockStatus(product.stock) },
          ...current,
        ]),
      updateProduct: (id, patch) =>
        setProducts((current) =>
          current.map((item) => {
            if (item.id !== id) return item;
            const next = { ...item, ...patch };
            return { ...next, status: stockStatus(next.stock) };
          }),
        ),
      deleteProduct: (id) => setProducts((current) => current.filter((item) => item.id !== id)),
      toggleArea: (id) => {
        setAreas((current) => current.map((area) => (area.id === id ? { ...area, active: !area.active } : area)));
        void fetch(`/api/admin/areas/${id}`, { method: "PATCH" });
      },
    };
  }, [orders, subscriptions, customers, coupons, products, areas, catalog, ready]);

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const value = useContext(AdminContext);
  if (!value) throw new Error("useAdmin must be used within AdminProvider");
  return value;
}
