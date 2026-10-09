"use client";

import { useCart } from "@/components/providers/Providers";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { products } from "@/data/products";
import { plans, weekDays } from "@/data/site";
import { formatINR, frequencyLabel } from "@/lib/format";
import type { Frequency } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const starters = ["p-ghee-500", "p-mustard", "p-groundnut", "p-sesame"]
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is NonNullable<typeof product> => Boolean(product));

export function HomeSubscriptionBuilder() {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState<Record<string, number>>({
    "p-ghee-500": 1,
    "p-mustard": 1,
    "p-groundnut": 1,
    "p-sesame": 1,
  });
  const [frequency, setFrequency] = useState<Frequency>("weekly");
  const [day, setDay] = useState("Monday");
  const [error, setError] = useState("");

  const total = starters.reduce((sum, product) => sum + product.price * (qty[product.id] ?? 0), 0);
  const dayLabel = frequency === "daily" ? "Every day" : day;

  function start() {
    const chosen = starters.filter((product) => (qty[product.id] ?? 0) > 0);
    if (chosen.length === 0) {
      setError("Add at least one product.");
      return;
    }
    chosen.forEach((product) =>
      addItem({
        productId: product.id,
        quantity: qty[product.id],
        mode: "subscribe",
        frequency,
        deliveryDay: dayLabel,
        silent: true,
      }),
    );
    router.push("/checkout");
  }

  return (
    <section id="builder" className="border-t border-line bg-cream">
      <div className="shell grid items-start gap-10 py-16 lg:grid-cols-12 md:py-24">
        <div className="lg:col-span-4">
          <p className="kicker">Build your everyday basket</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Choose what repeats.</h2>
          <p className="mt-4 text-muted">Set the quantities, the rhythm, and the day. Only products that can repeat are listed here.</p>
        </div>
        <form
          className="bg-white p-5 lift sm:p-7 lg:col-span-8"
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
        >
          <ul className="divide-y divide-line">
            {starters.map((product) => (
              <li key={product.id} className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-paper-2">
                    <Image src={product.image} alt="" fill className="object-cover" sizes="56px" />
                  </div>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted">
                      {product.unit} · {formatINR(product.price)}
                    </p>
                  </div>
                </div>
                <QuantitySelector
                  value={qty[product.id] ?? 0}
                  min={0}
                  onChange={(value) => setQty((current) => ({ ...current, [product.id]: value }))}
                  label={product.name}
                />
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted">Delivery frequency</span>
              <select className="field" value={frequency} onChange={(event) => setFrequency(event.target.value as Frequency)}>
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {frequencyLabel(plan.id)}
                  </option>
                ))}
              </select>
            </label>
            {frequency === "weekly" ? (
              <label className="text-sm">
                <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted">Delivery day</span>
                <select className="field" value={day} onChange={(event) => setDay(event.target.value)}>
                  {weekDays.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            ) : (
              <p className="self-end pb-3 text-sm text-muted">{frequency === "daily" ? "Delivered every morning." : "Delivered once a month."}</p>
            )}
          </div>
          <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Next delivery</p>
              <p className="mt-1 font-display text-2xl tracking-[-0.03em]">{dayLabel}</p>
              <p className="mt-2 font-display text-3xl tracking-[-0.03em]">{formatINR(total)}</p>
              <p className="text-sm text-muted">per delivery</p>
            </div>
            <button type="submit" className="h-12 bg-green px-6 text-sm text-cream hover:bg-green-2">
              Start your subscription
            </button>
          </div>
          {error ? <p className="mt-3 text-sm text-clay">{error}</p> : null}
        </form>
      </div>
    </section>
  );
}
