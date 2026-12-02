"use client";

import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { formatINR, frequencyLabel } from "@/lib/format";
import { productSizeVariants } from "@/lib/productVariants";
import { businessConfig } from "@/lib/businessConfig";
import type { PaymentMethod, PlacedOrder } from "@/types";
import { load } from "@cashfreepayments/cashfree-js";
import { Check, CreditCard, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const payments: Array<{ id: PaymentMethod; label: string; note: string; icon: React.ReactNode }> = [
  {
    id: "online",
    label: "Pay online",
    note: "UPI, cards, and netbanking via Cashfree.",
    icon: <CreditCard size={16} />,
  },
  {
    id: "cod",
    label: "Cash on delivery",
    note: "Pay when the basket arrives.",
    icon: <Truck size={16} />,
  },
];

/* ── Field wrapper ───────────────────────────────────────────────────────────── */
function Field({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
        {required && <span className="text-clay" aria-hidden>*</span>}
      </span>
      {children}
    </label>
  );
}

/* ── Checkout input style ────────────────────────────────────────────────────── */
const inputCls =
  "h-11 w-full rounded-lg border border-[#d6c9b0] bg-white px-3.5 text-[14px] text-ink outline-none transition placeholder:text-[#b8a898] focus:border-[#c18a43] focus:ring-2 focus:ring-[#c18a43]/15";

/* ── Order summary (compact, for sidebar) ───────────────────────────────────── */
function OrderPanel() {
  const { summary } = useCart();
  const { lines, subtotal, delivery, total } = summary;

  return (
    <div>
      {/* Line items */}
      <ul className="divide-y divide-[#eee5d6]">
        {lines.map((line) => {
          const sizeLabel = (() => {
            if (line.sizeId) {
              const v = productSizeVariants(line.product).find((s) => s.id === line.sizeId);
              if (v) return v.label;
            }
            return line.product.unit;
          })();
          return (
            <li key={line.id} className="flex gap-3 py-3.5">
              <div className="relative h-14 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-[#f0e8d8]">
                <Image
                  src={line.product.image}
                  alt={line.product.imageAlt}
                  fill sizes="48px"
                  className="object-contain object-center p-1"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-[13px] font-medium text-ink">{line.product.name}</p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {sizeLabel}
                  {line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : ""}
                  {" · "}Qty {line.quantity}
                </p>
              </div>
              <p className="flex-shrink-0 text-[13px] font-semibold tabular-nums text-ink">
                {formatINR(line.lineTotal)}
              </p>
            </li>
          );
        })}
      </ul>

      {/* Totals */}
      <dl className="mt-3 space-y-2 border-t border-[#e8dfc8] pt-3 text-sm">
        <div className="flex justify-between text-muted">
          <dt>Subtotal</dt>
          <dd className="tabular-nums">{formatINR(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-muted">
          <dt>Delivery</dt>
          <dd className={delivery === 0 ? "font-medium text-green" : "tabular-nums"}>
            {delivery === 0 ? "Free" : formatINR(delivery)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-[#e8dfc8] pt-2 text-base font-bold text-ink">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatINR(total)}</dd>
        </div>
      </dl>

      {/* Free delivery note */}
      {subtotal < businessConfig.freeDeliveryThreshold && (
        <p className="mt-3 rounded-lg bg-[#faf6ef] px-3 py-2 text-[12px] text-muted">
          Add {formatINR(businessConfig.freeDeliveryThreshold - subtotal)} more for free delivery.
        </p>
      )}
    </div>
  );
}

/* ── Section heading ─────────────────────────────────────────────────────────── */
function SectionHead({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#6b5f3a] text-[12px] font-bold text-cream">
        {step}
      </span>
      <h2 className="font-display text-xl tracking-[-0.02em] text-ink sm:text-2xl">{title}</h2>
    </div>
  );
}

/* ── Main CheckoutView ───────────────────────────────────────────────────────── */
export function CheckoutView() {
  const { summary, placeOrderRemote, saveOrder } = useCart();
  const router = useRouter();
  const [placing, setPlacing] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>("online");
  const [error, setError] = useState("");

  if (summary.lines.length === 0 && !placing) {
    return (
      <div className="py-20 text-center">
        <h1 className="display text-4xl">Nothing to check out.</h1>
        <Button href="/shop" className="mt-6">Browse products</Button>
      </div>
    );
  }

  async function place(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name        = String(data.get("name")    ?? "").trim();
    const phone       = String(data.get("phone")   ?? "").replace(/\s/g, "");
    const email       = String(data.get("email")   ?? "").trim();
    const addressLine = String(data.get("address") ?? "").trim();
    const area        = String(data.get("area")    ?? "").trim();
    const city        = String(data.get("city")    ?? "").trim();
    const pincode     = String(data.get("pincode") ?? "").trim();

    if (name.length < 2)          return setError("Please enter your name.");
    if (!/^\d{10}$/.test(phone))  return setError("Enter a valid 10-digit mobile number.");
    if (addressLine.length < 4)   return setError("Please enter your delivery address.");
    if (city.length < 2)          return setError("Please enter your city.");
    if (!/^\d{6}$/.test(pincode)) return setError("Enter a valid 6-digit PIN code.");

    setPlacing(true);
    setError("");

    const payload = { customerName: name, phone, email: email || undefined, addressLine, area, city, pincode };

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
      const json = (await res.json()) as { paymentSessionId?: string; order?: PlacedOrder; error?: string };
      if (!res.ok || !json.paymentSessionId) throw new Error(json.error || "Could not start payment.");
      if (json.order) saveOrder(json.order);

      const mode = (process.env.NEXT_PUBLIC_CASHFREE_ENV || "sandbox").toLowerCase() === "production" ? "production" : "sandbox";
      const cashfree = await load({ mode });
      const result   = await cashfree.checkout({ paymentSessionId: json.paymentSessionId, redirectTarget: "_self" });
      if (result?.error) throw new Error(result.error.message || "Checkout could not open.");
    } catch (err) {
      setPlacing(false);
      setError(err instanceof Error ? err.message : "Could not place order.");
    }
  }

  const submitLabel = placing
    ? payment === "online" ? "Opening payment…" : "Placing order…"
    : payment === "online" ? "Pay with Cashfree →" : "Place order →";

  return (
    <form onSubmit={place}>
      {/* Page heading */}
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#c18a43]">Checkout</p>
        <h1 className="display mt-2 text-[clamp(2.2rem,5vw,3.6rem)]">Complete your order</h1>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_360px]">
        {/* ── Left: form ──────────────────────────────────────────── */}
        <div className="space-y-8">

          {/* Contact */}
          <section className="rounded-2xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
            <SectionHead step={1} title="Contact information" />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required className="sm:col-span-2">
                <input className={inputCls} name="name" autoComplete="name" placeholder="Rahul Sharma" required />
              </Field>
              <Field label="Mobile number" required>
                <input className={inputCls} name="phone" inputMode="numeric" autoComplete="tel" placeholder="9876543210" required />
              </Field>
              <Field label="Email address">
                <input className={inputCls} name="email" type="email" autoComplete="email" placeholder="Optional" />
              </Field>
            </div>
          </section>

          {/* Address */}
          <section className="rounded-2xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
            <SectionHead step={2} title="Delivery address" />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Street address" required className="sm:col-span-2">
                <input className={inputCls} name="address" autoComplete="street-address" placeholder="House / flat / building" required />
              </Field>
              <Field label="Area / locality">
                <input className={inputCls} name="area" placeholder="Area, sector, colony" />
              </Field>
              <Field label="City" required>
                <input className={inputCls} name="city" autoComplete="address-level2" placeholder="Pune" required />
              </Field>
              <Field label="PIN code" required>
                <input className={inputCls} name="pincode" inputMode="numeric" autoComplete="postal-code" placeholder="411001" required />
              </Field>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
            <SectionHead step={3} title="Payment method" />
            <div className="mt-5 space-y-3">
              {payments.map((item) => (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition ${
                    payment === item.id
                      ? "border-[#c18a43] bg-[#faf6ef]"
                      : "border-[#e8dfc8] bg-white hover:border-[#c18a43]/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === item.id}
                    onChange={() => setPayment(item.id)}
                    className="sr-only"
                  />
                  {/* Custom radio */}
                  <span className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition ${
                    payment === item.id ? "border-[#c18a43] bg-[#c18a43]" : "border-[#d6c9b0] bg-white"
                  }`}>
                    {payment === item.id && <Check size={10} className="text-white" strokeWidth={3} />}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                      {item.icon}
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">{item.note}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Error */}
          {error && (
            <p className="rounded-xl border border-clay/30 bg-clay/8 px-4 py-3 text-sm text-clay" role="alert">
              {error}
            </p>
          )}

          {/* Submit — desktop */}
          <div className="hidden lg:block">
            <button
              type="submit"
              disabled={placing}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#6b5f3a] text-sm font-semibold text-cream transition hover:bg-[#47291f] disabled:opacity-50"
            >
              {submitLabel}
            </button>
            <p className="mt-3 text-center text-[11px] text-muted">
              Your order is confirmed after payment.
            </p>
          </div>
        </div>

        {/* ── Right: order summary ─────────────────────────────────── */}
        <aside className="lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl tracking-[-0.02em] text-ink">Order summary</h2>
            <div className="mt-4">
              <OrderPanel />
            </div>
          </div>

          {/* Back to cart */}
          <div className="mt-4 text-center">
            <Link href="/cart" className="text-[12px] text-muted underline-offset-2 hover:text-ink hover:underline">
              ← Back to cart
            </Link>
          </div>
        </aside>
      </div>

      {/* ── Mobile sticky submit bar ──────────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e8dfc8] bg-cream/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-[11px] text-muted">Order total</p>
            <p className="text-base font-bold tabular-nums text-ink">{formatINR(summary.total)}</p>
          </div>
          <button
            type="submit"
            disabled={placing}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#6b5f3a] text-sm font-semibold text-cream transition hover:bg-[#47291f] disabled:opacity-50"
          >
            {placing ? "Please wait…" : payment === "online" ? "Pay now →" : "Place order →"}
          </button>
        </div>
      </div>

      {/* Spacer for sticky bar */}
      <div className="h-20 lg:hidden" />
    </form>
  );
}
