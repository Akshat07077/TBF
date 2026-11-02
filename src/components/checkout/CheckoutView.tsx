"use client";

import { OrderSummary } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import type { PaymentMethod, PlacedOrder } from "@/types";
import { load } from "@cashfreepayments/cashfree-js";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const payments: Array<{ id: PaymentMethod; label: string; note: string }> = [
  {
    id: "online",
    label: "Pay online",
    note: "UPI, cards, and netbanking via Cashfree.",
  },
  { id: "cod", label: "Cash on delivery", note: "Pay when the basket arrives." },
];

export function CheckoutView() {
  const { summary, placeOrderRemote, saveOrder } = useCart();
  const router = useRouter();
  const [placing, setPlacing] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>("online");
  const [error, setError] = useState("");

  if (summary.lines.length === 0 && !placing) {
    return (
      <div className="py-16">
        <h1 className="display text-5xl">Nothing to check out.</h1>
        <Button href="/shop" className="mt-6">Shop fresh</Button>
      </div>
    );
  }

  async function place(event: FormEvent<HTMLFormElement>) {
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

    setPlacing(true);
    setError("");

    const payload = {
      customerName: name,
      phone,
      email: email || undefined,
      addressLine,
      area,
      city,
      pincode,
    };

    try {
      if (payment === "cod") {
        await placeOrderRemote({ ...payload, payment: "cod" });
        router.push("/order-confirmation");
        return;
      }

      const res = await fetch("/api/payments/cashfree/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        paymentSessionId?: string;
        order?: PlacedOrder;
        error?: string;
      };
      if (!res.ok || !json.paymentSessionId) {
        throw new Error(json.error || "Could not start Cashfree payment.");
      }

      if (json.order) saveOrder(json.order);

      const mode =
        (process.env.NEXT_PUBLIC_CASHFREE_ENV || "sandbox").toLowerCase() ===
        "production"
          ? "production"
          : "sandbox";
      const cashfree = await load({ mode });
      const result = await cashfree.checkout({
        paymentSessionId: json.paymentSessionId,
        redirectTarget: "_self",
      });

      if (result?.error) {
        throw new Error(result.error.message || "Checkout could not open.");
      }
    } catch (err) {
      setPlacing(false);
      setError(err instanceof Error ? err.message : "Could not place order.");
    }
  }

  return (
    <form onSubmit={place} className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.75fr]">
      <div className="space-y-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Checkout</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]">Place the order.</h1>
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
          <h2 className="font-display text-2xl">Payment</h2>
          <div className="mt-4 grid gap-2">
            {payments.map((item) => (
              <label
                key={item.id}
                className={`cursor-pointer border px-4 py-3 ${payment === item.id ? "border-ink bg-white" : "border-line"}`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === item.id}
                    onChange={() => setPayment(item.id)}
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                </span>
                <span className="mt-1 block pl-7 text-sm text-muted">{item.note}</span>
              </label>
            ))}
          </div>
        </section>

        {error ? <p className="text-sm text-clay">{error}</p> : null}
        <Button type="submit" disabled={placing}>
          {placing
            ? payment === "online"
              ? "Opening Cashfree…"
              : "Placing order…"
            : payment === "online"
              ? "Pay with Cashfree"
              : "Place order"}
        </Button>
      </div>

      <aside className="border border-line bg-white p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl">Order summary</h2>
        <OrderSummary />
      </aside>
    </form>
  );
}
