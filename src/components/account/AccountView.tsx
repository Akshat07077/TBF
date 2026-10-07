"use client";

import { useCart } from "@/components/providers/Providers";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatINR, frequencyLabel } from "@/lib/format";
import { useState } from "react";

type SampleSub = { id: string; name: string; detail: string; status: "Active" | "Paused" };

const sampleSubs: SampleSub[] = [
  { id: "milk", name: "Farm Fresh Milk", detail: "1 L · Every day", status: "Active" },
  { id: "eggs", name: "Farm Eggs", detail: "6 pcs · Every Monday", status: "Active" },
];

export function AccountView() {
  const { pastOrders, lastOrder } = useCart();
  const [subs, setSubs] = useState(sampleSubs);
  const [skipped, setSkipped] = useState<string | null>(null);
  const orders = pastOrders.length > 0 ? pastOrders : lastOrder ? [lastOrder] : [];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
      <aside className="border border-line bg-white p-6">
        <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Customer account</p>
        <h1 className="display mt-3 text-4xl">Your home account</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Sign-in with a phone OTP connects here when the store launches. This screen is the foundation: orders, subscriptions, and the controls to pause or skip.
        </p>
        <Button href="/subscription" variant="secondary" className="mt-6">Manage a new subscription</Button>
      </aside>
      <div className="space-y-10">
        <section>
          <h2 className="font-display text-3xl">Orders</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Orders placed in this browser session will show up here. None yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line border border-line bg-white">
              {orders.map((order) => (
                <li key={order.id} className="px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{order.id}</p>
                    <Badge tone="green">Confirmed</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{order.slotLabel}</p>
                  <p className="mt-2 text-sm">{order.lines.map((line) => line.name).join(", ")}</p>
                  <p className="mt-2 text-sm tabular-nums">{formatINR(order.total)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section>
          <h2 className="font-display text-3xl">Subscriptions</h2>
          <p className="mt-2 text-sm text-muted">Sample subscriptions, so the pause and skip controls are visible. They are not live customer records.</p>
          <ul className="mt-4 divide-y divide-line border border-line bg-white">
            {subs.map((sub) => (
              <li key={sub.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{sub.name}</p>
                  <p className="text-sm text-muted">{sub.detail}</p>
                  {skipped === sub.id ? <p className="mt-1 text-sm text-gold">Next delivery skipped in this demo.</p> : null}
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={sub.status === "Active" ? "green" : "gold"}>{sub.status}</Badge>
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
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">A placed subscription also appears in the cart and on the order as {frequencyLabel("weekly").toLowerCase()} when you choose that plan.</p>
        </section>
      </div>
    </div>
  );
}
