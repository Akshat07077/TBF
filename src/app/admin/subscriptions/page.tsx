"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";
import type { SubscriptionStatus } from "@/types";
import { useState } from "react";

const statuses: SubscriptionStatus[] = ["Active", "Paused", "Cancelled"];

export default function SubscriptionsAdminPage() {
  const { subscriptions, setSubscriptionStatus, patchSubscription } = useAdmin();
  const [view, setView] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const selected = subscriptions.find((item) => item.id === view);

  return (
    <div>
      <h1 className="display text-4xl">Subscriptions</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">Pause, edit the next delivery note, or cancel. Customers can do the same from their account once sign-in is connected.</p>
      <div className="table-wrap mt-6">
        <table className="data">
          <thead>
            <tr>
              <th>Customer</th><th>Product</th><th>Frequency</th><th>Next delivery</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((item) => (
              <tr key={item.id}>
                <td>{item.customer}</td>
                <td>
                  {item.product}
                  <span className="block text-xs text-muted">{item.quantity}</span>
                </td>
                <td>{item.frequency} · {item.deliveryDay}</td>
                <td>
                  {editing === item.id ? (
                    <input
                      className="field h-9 min-h-0"
                      defaultValue={item.nextDelivery}
                      aria-label="Next delivery"
                      onBlur={(event) => {
                        patchSubscription(item.id, { nextDelivery: event.target.value });
                        setEditing(null);
                      }}
                    />
                  ) : (
                    item.nextDelivery
                  )}
                </td>
                <td>
                  <Badge tone={item.status === "Active" ? "green" : item.status === "Paused" ? "gold" : "muted"}>{item.status}</Badge>
                </td>
                <td>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => setView(item.id)}>View</button>
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => setSubscriptionStatus(item.id, item.status === "Paused" ? "Active" : "Paused")}>
                      {item.status === "Paused" ? "Resume" : "Pause"}
                    </button>
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => setEditing(item.id)}>Edit</button>
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => setSubscriptionStatus(item.id, "Cancelled")}>Cancel</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected ? (
        <div className="mt-4 border border-line bg-white p-5">
          <h2 className="font-display text-3xl">{selected.product}</h2>
          <p className="mt-2 text-sm">{selected.customer} · {selected.quantity} · {selected.frequency} on {selected.deliveryDay}</p>
          <p className="mt-1 text-sm text-muted">Next delivery: {selected.nextDelivery}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button key={status} type="button" className="border border-line px-3 py-2 text-sm hover:border-ink" onClick={() => setSubscriptionStatus(selected.id, status)}>
                Mark {status}
              </button>
            ))}
          </div>
          <button type="button" className="mt-4 text-sm underline-offset-4 hover:underline" onClick={() => setView(null)}>Close</button>
        </div>
      ) : null}
    </div>
  );
}
