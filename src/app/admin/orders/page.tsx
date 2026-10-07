"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/format";
import type { OrderStatus } from "@/types";
import { useMemo, useState } from "react";

const statuses: OrderStatus[] = ["Pending", "Confirmed", "Packed", "Out for Delivery", "Delivered", "Cancelled"];

const tone: Record<OrderStatus, "gold" | "green" | "clay" | "muted" | "ink"> = {
  Pending: "gold",
  Confirmed: "ink",
  Packed: "gold",
  "Out for Delivery": "green",
  Delivered: "green",
  Cancelled: "muted",
};

export default function OrdersPage() {
  const { orders, setOrderStatus } = useAdmin();
  const [status, setStatus] = useState<"All" | OrderStatus>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const visible = useMemo(
    () =>
      orders.filter((order) => {
        const matchesStatus = status === "All" || order.status === status;
        const needle = query.trim().toLowerCase();
        const matchesQuery = !needle || order.id.toLowerCase().includes(needle) || order.customer.toLowerCase().includes(needle);
        return matchesStatus && matchesQuery;
      }),
    [orders, status, query],
  );
  const selected = orders.find((order) => order.id === open);

  return (
    <div>
      <h1 className="display text-4xl">Orders</h1>
      <p className="mt-2 text-sm text-muted">Move an order from pending to delivered. The change stays in this session.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input className="field sm:max-w-xs" placeholder="Search order or customer" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select className="field sm:max-w-xs" value={status} onChange={(event) => setStatus(event.target.value as "All" | OrderStatus)}>
          <option value="All">All statuses</option>
          {statuses.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="table-wrap mt-5">
        <table className="data">
          <thead>
            <tr>
              <th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Payment</th><th>Delivery</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((order) => (
              <tr key={order.id}>
                <td>
                  <button type="button" className="underline-offset-4 hover:underline" onClick={() => setOpen(order.id)}>{order.id}</button>
                </td>
                <td>{order.customer}</td>
                <td>{order.items}</td>
                <td>{formatINR(order.amount)}</td>
                <td>{order.payment}</td>
                <td>{order.delivery}</td>
                <td>
                  <select className="field h-9 min-h-0 py-1" value={order.status} aria-label={`Status for ${order.id}`} onChange={(event) => setOrderStatus(order.id, event.target.value as OrderStatus)}>
                    {statuses.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected ? (
        <div className="mt-4 border border-line bg-white p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Order</p>
              <h2 className="font-display text-3xl">{selected.id}</h2>
              <p className="mt-2 text-sm">{selected.customer} · {selected.itemCount} items · {selected.items}</p>
              <p className="text-sm text-muted">{selected.payment} · {selected.delivery}</p>
            </div>
            <Badge tone={tone[selected.status]}>{selected.status}</Badge>
          </div>
          <button type="button" className="mt-4 text-sm underline-offset-4 hover:underline" onClick={() => setOpen(null)}>Close</button>
        </div>
      ) : null}
    </div>
  );
}
