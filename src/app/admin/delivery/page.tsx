"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";
import { adminOrders } from "@/data/admin";
import { useState } from "react";

type RunStatus = "Preparing" | "Out for Delivery" | "Delivered";

const seed = adminOrders
  .filter((order) => order.status !== "Cancelled" && order.status !== "Delivered")
  .map((order) => ({
    id: order.id,
    customer: order.customer,
    order: order.items,
    address: order.delivery,
    slot: order.delivery,
    status: (order.status === "Out for Delivery" ? "Out for Delivery" : "Preparing") as RunStatus,
  }));

export default function DeliveryPage() {
  const { areas, toggleArea } = useAdmin();
  const [runs, setRuns] = useState(seed);

  function advance(id: string) {
    setRuns((current) =>
      current.map((run) => {
        if (run.id !== id) return run;
        const status: RunStatus = run.status === "Preparing" ? "Out for Delivery" : "Delivered";
        return { ...run, status };
      }),
    );
  }

  return (
    <div>
      <h1 className="display text-4xl">Delivery</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">Today’s runs, then the areas that are open for orders.</p>
      <h2 className="mt-8 font-display text-2xl">Today’s deliveries</h2>
      <div className="table-wrap mt-4">
        <table className="data">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Order</th>
              <th>Address</th>
              <th>Time slot</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {runs.map((run) => (
              <tr key={run.id}>
                <td>{run.customer}</td>
                <td>
                  {run.id}
                  <span className="block text-xs text-muted">{run.order}</span>
                </td>
                <td>{run.address}</td>
                <td>{run.slot}</td>
                <td>
                  <Badge tone={run.status === "Delivered" ? "green" : run.status === "Out for Delivery" ? "gold" : "muted"}>
                    {run.status}
                  </Badge>
                </td>
                <td>
                  {run.status !== "Delivered" ? (
                    <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => advance(run.id)}>
                      {run.status === "Preparing" ? "Send out" : "Mark delivered"}
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-10 font-display text-2xl">Areas</h2>
      <div className="mt-4 grid gap-3">
        {areas.map((area) => (
          <article key={area.id} className="flex flex-col gap-3 border border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-medium">{area.name}</h3>
              <p className="text-sm text-muted">{area.window}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={area.active ? "green" : "muted"}>{area.active ? "Accepting orders" : "Paused"}</Badge>
              <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => toggleArea(area.id)}>
                {area.active ? "Pause area" : "Resume area"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
