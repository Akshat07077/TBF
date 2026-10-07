"use client";

import { OrderSummary } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { deliverySlots } from "@/data/site";
import { businessConfig } from "@/lib/businessConfig";
import { nextOrderId } from "@/lib/format";
import type { PaymentMethod } from "@/types";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const payments: Array<{ id: PaymentMethod; label: string; note: string }> = [
  { id: "upi", label: "UPI", note: "GPay, PhonePe, or any UPI app. Not charged in this demo." },
  { id: "card", label: "Card", note: "Card payments connect to a gateway at launch. Not charged in this demo." },
  { id: "cod", label: "Cash on delivery", note: "Pay when the basket arrives." },
];

export function CheckoutView() {
  const { summary, saveOrder } = useCart();
  const router = useRouter();
  const [placing, setPlacing] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>("upi");
  const [slot, setSlot] = useState(deliverySlots[0].id);
  const [error, setError] = useState("");

  if (summary.lines.length === 0 && !placing) {
    return (
      <div className="py-16">
        <h1 className="display text-5xl">Nothing to check out.</h1>
        <Button href="/shop" className="mt-6">Shop fresh</Button>
      </div>
    );
  }

  function place(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\s/g, "");
    const email = String(data.get("email") ?? "").trim();
    const addressLine = String(data.get("address") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const pincode = String(data.get("pincode") ?? "").trim();

    if (name.length < 2) return setError("Add the name for this delivery.");
    if (!/^\d{10}$/.test(phone)) return setError("Use a 10-digit mobile number.");
    if (addressLine.length < 4) return setError("Add a delivery address.");
    if (city.length < 2) return setError("Add a city.");
    if (!/^\d{6}$/.test(pincode)) return setError("Use a 6-digit PIN code.");

    const slotLabel = deliverySlots.find((item) => item.id === slot)?.label ?? deliverySlots[0].label;
    setPlacing(true);
    saveOrder({
      id: nextOrderId(),
      createdAt: new Date().toISOString(),
      customerName: name,
      phone,
      email,
      addressLine,
      area,
      city,
      pincode,
      slotLabel,
      payment,
      lines: summary.lines.map((line) => ({
        name: line.product.name,
        unit: line.product.unit,
        quantity: line.quantity,
        price: line.product.price,
        mode: line.mode,
        frequency: line.frequency,
        deliveryDay: line.deliveryDay,
      })),
      subtotal: summary.subtotal,
      delivery: summary.delivery,
      total: summary.total,
    });
    window.setTimeout(() => router.push("/order-confirmation"), 0);
  }

  return (
    <form onSubmit={place} className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.75fr]">
      <div className="space-y-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Checkout</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]">Place the order.</h1>
          <p className="mt-3 text-sm text-muted">Payment is simulated. Nothing is charged.</p>
        </div>

        <section>
          <h2 className="font-display text-2xl">Contact information</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Name</span>
              <input className="field" name="name" autoComplete="name" required />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Phone</span>
              <input className="field" name="phone" inputMode="numeric" autoComplete="tel" required />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Email</span>
              <input className="field" name="email" type="email" autoComplete="email" placeholder="Optional" />
            </label>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Delivery address</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Address</span>
              <input className="field" name="address" autoComplete="street-address" required />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Area</span>
              <input className="field" name="area" placeholder="Area, if you use one" />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">City</span>
              <input className="field" name="city" autoComplete="address-level2" required />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">PIN code</span>
              <input className="field" name="pincode" inputMode="numeric" autoComplete="postal-code" required />
            </label>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Delivery schedule</h2>
          <p className="mt-2 text-sm text-muted">These slots are illustrative until delivery areas are confirmed. Free delivery begins at ₹{businessConfig.freeDeliveryThreshold}.</p>
          <div className="mt-4 grid gap-2">
            {deliverySlots.map((item) => (
              <label key={item.id} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 ${slot === item.id ? "border-ink bg-white" : "border-line"}`}>
                <input type="radio" name="slot" checked={slot === item.id} onChange={() => setSlot(item.id)} />
                <span className="text-sm">{item.label}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Payment method</h2>
          <div className="mt-4 grid gap-2">
            {payments.map((item) => (
              <label key={item.id} className={`cursor-pointer border px-4 py-3 ${payment === item.id ? "border-ink bg-white" : "border-line"}`}>
                <span className="flex items-center gap-3">
                  <input type="radio" name="payment" checked={payment === item.id} onChange={() => setPayment(item.id)} />
                  <span className="text-sm font-medium">{item.label}</span>
                </span>
                <span className="mt-1 block pl-7 text-sm text-muted">{item.note}</span>
              </label>
            ))}
          </div>
        </section>

        {error ? <p className="text-sm text-clay">{error}</p> : null}
        <Button type="submit">Place order</Button>
      </div>

      <aside className="border border-line bg-white p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl">Order summary</h2>
        <OrderSummary />
      </aside>
    </form>
  );
}
