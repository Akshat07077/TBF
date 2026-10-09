"use client";

import { useCart } from "@/components/providers/Providers";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/format";
import { useState } from "react";

type Tab = "Overview" | "Orders" | "Subscriptions" | "Addresses" | "Profile";

type AccountSub = {
  id: string;
  name: string;
  unit: string;
  frequency: string;
  next: string;
  qty: number;
  status: "Active" | "Paused";
};

const startingSubs: AccountSub[] = [
  { id: "ghee", name: "A2 Gir Cow Desi Ghee", unit: "1 L", frequency: "Every week", next: "Monday", qty: 1, status: "Active" },
  { id: "oil", name: "Cold-Pressed Yellow Mustard Oil", unit: "1 L", frequency: "Every week", next: "Monday", qty: 1, status: "Active" },
];

const tabs: Tab[] = ["Overview", "Orders", "Subscriptions", "Addresses", "Profile"];

export function AccountView() {
  const { pastOrders, lastOrder } = useCart();
  const [tab, setTab] = useState<Tab>("Overview");
  const [subs, setSubs] = useState(startingSubs);
  const [editing, setEditing] = useState<string | null>(null);
  const [skipped, setSkipped] = useState<string | null>(null);
  const orders = pastOrders.length > 0 ? pastOrders : lastOrder ? [lastOrder] : [];

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Account</p>
      <h1 className="display mt-3 text-4xl md:text-5xl">Your home account</h1>
      <div className="mt-8 flex gap-1 overflow-x-auto border-b border-line" role="tablist">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={`shrink-0 px-4 py-3 text-sm ${tab === item ? "border-b-2 border-ink text-ink" : "text-muted"}`}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === "Overview" ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="border border-line bg-white p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Orders</p>
            <p className="mt-2 font-display text-4xl">{orders.length}</p>
          </article>
          <article className="border border-line bg-white p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Subscriptions</p>
            <p className="mt-2 font-display text-4xl">{subs.filter((item) => item.status === "Active").length}</p>
          </article>
          <article className="border border-line bg-white p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Next delivery</p>
            <p className="mt-2 font-display text-3xl">Monday</p>
          </article>
        </div>
      ) : null}

      {tab === "Orders" ? (
        <section className="mt-8">
          {orders.length === 0 ? (
            <p className="text-sm text-muted">No orders yet. A placed order will appear here.</p>
          ) : (
            <ul className="divide-y divide-line border border-line bg-white">
              {orders.map((order) => (
                <li key={order.id} className="px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{order.id}</p>
                    <Badge tone="green">Confirmed</Badge>
                  </div>
                  <p className="mt-2 text-sm">{order.lines.map((line) => line.name).join(", ")}</p>
                  <p className="mt-1 text-sm text-muted">{order.slotLabel}</p>
                  <p className="mt-2 text-sm tabular-nums">{formatINR(order.total)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {tab === "Subscriptions" ? (
        <section className="mt-8">
          <ul className="divide-y divide-line border border-line bg-white">
            {subs.map((sub) => (
              <li key={sub.id} className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{sub.name}</p>
                  <p className="text-sm text-muted">
                    {sub.unit} · {sub.qty} · {sub.frequency}
                  </p>
                  <p className="text-sm text-muted">Next delivery: {skipped === sub.id ? "Skipped" : sub.next}</p>
                  {editing === sub.id ? (
                    <label className="mt-3 block text-sm">
                      Quantity
                      <input
                        className="field mt-1 max-w-24"
                        type="number"
                        min={1}
                        value={sub.qty}
                        onChange={(event) =>
                          setSubs((current) =>
                            current.map((item) =>
                              item.id === sub.id ? { ...item, qty: Math.max(1, Number(event.target.value) || 1) } : item,
                            ),
                          )
                        }
                      />
                    </label>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={sub.status === "Active" ? "green" : "gold"}>{sub.status}</Badge>
                  <Button href="/subscription" variant="ghost" size="sm">Manage</Button>
                  <button
                    type="button"
                    className="text-sm underline-offset-4 hover:underline"
                    onClick={() =>
                      setSubs((current) =>
                        current.map((item) =>
                          item.id === sub.id ? { ...item, status: item.status === "Active" ? "Paused" : "Active" } : item,
                        ),
                      )
                    }
                  >
                    {sub.status === "Active" ? "Pause" : "Resume"}
                  </button>
                  <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setSkipped(sub.id)}>
                    Skip
                  </button>
                  <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setEditing(editing === sub.id ? null : sub.id)}>
                    Edit
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {tab === "Addresses" ? (
        <section className="mt-8 border border-line bg-white p-5">
          {lastOrder ? (
            <>
              <p className="font-medium">{lastOrder.customerName}</p>
              <p className="mt-2 text-sm text-muted">
                {lastOrder.addressLine}
                {lastOrder.area ? `, ${lastOrder.area}` : ""}, {lastOrder.city} {lastOrder.pincode}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted">Addresses from checkout will be kept here.</p>
          )}
        </section>
      ) : null}

      {tab === "Profile" ? (
        <section className="mt-8 border border-line bg-white p-5">
          <p className="font-medium">{lastOrder?.customerName || "Your name"}</p>
          <p className="mt-2 text-sm text-muted">{lastOrder?.phone || "Phone appears after the first order."}</p>
          <p className="mt-1 text-sm text-muted">{lastOrder?.email || "Email is optional at checkout."}</p>
        </section>
      ) : null}
    </div>
  );
}
