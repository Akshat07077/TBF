"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";

export default function DeliveryPage() {
  const { areas, toggleArea } = useAdmin();
  return (
    <div>
      <h1 className="display text-4xl">Delivery</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Areas are unnamed on purpose. Add the farm’s real neighbourhoods here when the delivery map is decided. Slots in checkout use morning and evening windows.
      </p>
      <div className="mt-6 grid gap-3">
        {areas.map((area) => (
          <article key={area.id} className="flex flex-col gap-3 border border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-medium">{area.name}</h2>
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
