"use client";

import {
  adminCoupons,
  adminCustomers,
  adminInventorySeed,
  adminOrders,
  adminSubscriptions,
  deliveryAreas,
} from "@/data/admin";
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
import { createContext, useContext, useMemo, useState } from "react";

type AdminState = {
  orders: AdminOrder[];
  subscriptions: AdminSubscription[];
  customers: AdminCustomer[];
  coupons: AdminCoupon[];
  products: AdminProduct[];
  areas: typeof deliveryAreas;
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
  const [orders, setOrders] = useState(adminOrders);
  const [subscriptions, setSubscriptions] = useState(adminSubscriptions);
  const [customers] = useState(adminCustomers);
  const [coupons, setCoupons] = useState(adminCoupons);
  const [products, setProducts] = useState(adminInventorySeed);
  const [areas, setAreas] = useState(deliveryAreas);

  const value = useMemo<AdminState>(() => {
    const revenue = orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.amount, 0);
    return {
      orders,
      subscriptions,
      customers,
      coupons,
      products,
      areas,
      stats: {
        orders: orders.length,
        revenue,
        activeSubscriptions: subscriptions.filter((item) => item.status === "Active").length,
        customers: customers.length,
        products: catalog.length,
      },
      setOrderStatus: (id, status) => setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order))),
      setSubscriptionStatus: (id, status) =>
        setSubscriptions((current) => current.map((item) => (item.id === id ? { ...item, status } : item))),
      patchSubscription: (id, patch) =>
        setSubscriptions((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item))),
      setCouponStatus: (id, status) => setCoupons((current) => current.map((item) => (item.id === id ? { ...item, status } : item))),
      adjustStock: (id, delta) =>
        setProducts((current) =>
          current.map((item) => {
            if (item.id !== id) return item;
            const stock = Math.max(0, item.stock + delta);
            return { ...item, stock, status: stockStatus(stock) };
          }),
        ),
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
      toggleArea: (id) => setAreas((current) => current.map((area) => (area.id === id ? { ...area, active: !area.active } : area))),
    };
  }, [orders, subscriptions, customers, coupons, products, areas, catalog]);

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const value = useContext(AdminContext);
  if (!value) throw new Error("useAdmin must be used within AdminProvider");
  return value;
}
