"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/format";
import type { OrderStatus } from "@/types";
import Link from "next/link";

const tone: Record<OrderStatus, "gold" | "green" | "clay" | "muted" | "ink"> = {
  Pending: "gold",
  Confirmed: "ink",
  Packed: "gold",
  "Out for Delivery": "green",
  Delivered: "green",
  Cancelled: "muted",
};

export default function AdminHomePage() {
  const { stats, orders, subscriptions } = useAdmin();
  const cards = [
    { label: "Total orders", value: String(stats.orders), href: "/admin/orders" },
    { label: "Revenue", value: formatINR(stats.revenue), href: "/admin/orders" },
    { label: "Active subscriptions", value: String(stats.activeSubscriptions), href: "/admin/subscriptions" },
    { label: "Customers", value: String(stats.customers), href: "/admin/customers" },
    { label: "Products", value: String(stats.products), href: "/admin/products" },
  ];

  return (
    <div>
      <h1 className="display text-4xl md:text-5xl">The morning desk.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Orders, subscriptions, stock, and delivery areas in one place. Figures below are sample data for the demonstration, calculated from the lists in this desk.
      </p>
      <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="bg-white px-4 py-5 hover:bg-cream">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{card.label}</p>
            <p className="mt-2 font-display text-3xl tracking-[-0.03em]">{card.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-2xl">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm underline-offset-4 hover:underline">All orders</Link>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{formatINR(order.amount)}</td>
                    <td><Badge tone={tone[order.status]}>{order.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-2xl">Subscriptions</h2>
            <Link href="/admin/subscriptions" className="text-sm underline-offset-4 hover:underline">Manage</Link>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr><th>Customer</th><th>Product</th><th>Next</th><th>Status</th></tr>
              </thead>
              <tbody>
                {subscriptions.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td>{item.customer}</td>
                    <td>{item.product}</td>
                    <td>{item.nextDelivery}</td>
                    <td><Badge tone={item.status === "Active" ? "green" : item.status === "Paused" ? "gold" : "muted"}>{item.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
