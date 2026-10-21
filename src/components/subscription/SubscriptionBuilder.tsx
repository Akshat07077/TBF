"use client";

import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { plans, subscriptionBenefits, weekDays } from "@/data/site";
import { useCatalogProducts } from "@/lib/catalogStore";
import { formatINR, frequencyLabel } from "@/lib/format";
import type { Frequency } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export function SubscriptionBuilder() {
  const catalog = useCatalogProducts();
  const subscribable = catalog.filter((product) => product.subscriptionAvailable && product.available);
  const params = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  const requested = params.get("product");
  const requestedPlan = params.get("plan");
  const initial = subscribable.find((product) => product.slug === requested) ?? subscribable[0];
  const initialFrequency: Frequency =
    requestedPlan === "daily" || requestedPlan === "weekly" || requestedPlan === "monthly" ? requestedPlan : "monthly";

  const [pickedProduct, setPickedProduct] = useState<{ key: string | null; id: string } | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [pickedFrequency, setPickedFrequency] = useState<{ key: string | null; value: Frequency } | null>(null);
  const [deliveryDay, setDeliveryDay] = useState("Monday");
  const [monthDay, setMonthDay] = useState("1");
  const [startDate, setStartDate] = useState("");
  const [error, setError] = useState("");

  const productId = pickedProduct?.key === requested ? pickedProduct.id : initial.id;
  const frequency = pickedFrequency?.key === (requestedPlan ?? "") ? pickedFrequency.value : initialFrequency;
  const product = useMemo(() => subscribable.find((item) => item.id === productId) ?? subscribable[0], [productId]);
  const dayLabel = frequency === "daily" ? "Every day" : frequency === "monthly" ? `Day ${monthDay}` : deliveryDay;

  function start() {
    if (!product) {
      setError("Choose a product to continue.");
      return;
    }
    if (!startDate) {
      setError("Choose a start date.");
      return;
    }
    addItem({
      productId: product.id,
      quantity,
      mode: "subscribe",
      frequency,
      deliveryDay: dayLabel,
      startDate,
    });
    window.setTimeout(() => router.push("/checkout"), 0);
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Subscriptions</p>
        <h1 className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)]">Your essentials, delivered automatically.</h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
          Choose your products. Choose your schedule. We handle the recurring orders.
        </p>
        <ol className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
          {["Choose a product and how much you need.", "Pick daily, weekly, or monthly.", "Tell us the day, and we repeat the order."].map((step, index) => (
            <li key={step} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="font-display text-xl text-gold">0{index + 1}</span>
              <span className="pt-1 text-ink-soft">{step}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-8 space-y-2 text-sm text-ink-soft">
          {subscriptionBenefits.map((benefit) => (
            <li key={benefit} className="flex gap-2">
              <span className="text-gold">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <form
        className="border border-line bg-white p-5 sm:p-7 lg:col-span-7"
        onSubmit={(event) => {
          event.preventDefault();
          start();
        }}
      >
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Build a subscription</p>
        <label className="mt-5 block text-sm">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted">Product</span>
          <select className="field" value={productId} onChange={(event) => setPickedProduct({ key: requested, id: event.target.value })}>
            {subscribable.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — {formatINR(item.price)} / {item.unit}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-5">
          <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted">Quantity</p>
          <div className="flex items-center justify-between gap-4">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <p className="text-sm text-muted">
              {quantity} × {product.unit}
            </p>
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="text-[11px] uppercase tracking-[0.16em] text-muted">Frequency</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {plans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setPickedFrequency({ key: requestedPlan ?? "", value: plan.id })}
                className={`border px-3 py-3 text-left ${frequency === plan.id ? "border-ink bg-paper" : "border-line"}`}
                aria-pressed={frequency === plan.id}
              >
                <span className="block text-sm font-medium">{plan.name}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">{plan.text}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {frequency === "weekly" ? (
          <fieldset className="mt-6">
            <legend className="text-[11px] uppercase tracking-[0.16em] text-muted">Delivery day</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {weekDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setDeliveryDay(day)}
                  className={`h-9 px-3 text-sm ${deliveryDay === day ? "bg-ink text-cream" : "bg-paper text-ink"}`}
                  aria-pressed={deliveryDay === day}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {frequency === "monthly" ? (
          <label className="mt-6 block text-sm">
            <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted">Day of month</span>
            <select className="field" value={monthDay} onChange={(event) => setMonthDay(event.target.value)}>
              {Array.from({ length: 28 }, (_, index) => String(index + 1)).map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="mt-6 block text-sm">
          <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted">Start date</span>
          <input className="field" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required />
        </label>

        <div className="mt-6 border border-line bg-cream px-4 py-4 text-sm">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">This subscription</p>
          <p className="mt-2 font-display text-2xl tracking-[-0.03em]">{product.name}</p>
          <p className="mt-1 text-muted">
            {quantity} × {product.unit} · {frequencyLabel(frequency)} · {dayLabel}
          </p>
          <p className="mt-2 tabular-nums">{formatINR(product.price * quantity)} each delivery</p>
        </div>

        {error ? <p className="mt-3 text-sm text-clay">{error}</p> : null}

        <Button type="submit" className="mt-5 w-full">
          Start subscription
        </Button>
        <p className="mt-4 text-center text-xs tracking-wide text-muted uppercase">
          Pause anytime · Skip a delivery · Change quantities · Manage your subscription
        </p>
      </form>
    </div>
  );
}
