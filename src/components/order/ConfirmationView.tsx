"use client";

import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { formatINR, frequencyLabel } from "@/lib/format";
import Link from "next/link";

export function ConfirmationView() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="py-16">
        <h1 className="display text-5xl">No order yet.</h1>
        <p className="mt-3 text-muted">Place an order from the shop to see the confirmation.</p>
        <Button href="/shop" className="mt-6">Continue shopping</Button>
      </div>
    );
  }

  const paymentLabel = lastOrder.payment === "upi" ? "UPI" : lastOrder.payment === "card" ? "Card" : "Cash on delivery";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Order confirmed</p>
        <h1 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)]">Order confirmed.</h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">Thank you for choosing Three Brothers Farms.</p>
        <p className="mt-6 font-display text-3xl tracking-[0.04em]">{lastOrder.id}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-line bg-white p-4">
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Estimated delivery</dt>
            <dd className="mt-2 font-display text-[1.35rem] leading-snug text-balance">{lastOrder.slotLabel}</dd>
          </div>
          <div className="border border-line bg-white p-4">
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Payment</dt>
            <dd className="mt-2 font-display text-2xl">{paymentLabel}</dd>
            <dd className="text-sm text-muted">Recorded for the demo. Not charged.</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/account">Track order</Button>
          <Button href="/shop" variant="secondary">Continue shopping</Button>
        </div>
      </div>
      <aside className="border border-line bg-white p-5">
        <h2 className="font-display text-2xl">Products</h2>
        <ul className="mt-4 divide-y divide-line">
          {lastOrder.lines.map((line) => (
            <li key={`${line.name}-${line.mode}-${line.frequency ?? ""}`} className="flex items-start justify-between gap-4 py-3 text-sm">
              <span>
                <span className="block font-medium">{line.name}</span>
                <span className="text-muted">
                  {line.quantity} × {formatINR(line.price)} · {line.unit}
                  {line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : ""}
                </span>
              </span>
              <span className="tabular-nums">{formatINR(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatINR(lastOrder.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>{lastOrder.delivery === 0 ? "Free" : formatINR(lastOrder.delivery)}</dd></div>
          <div className="flex justify-between text-base font-medium"><dt>Total</dt><dd>{formatINR(lastOrder.total)}</dd></div>
        </dl>
        <p className="mt-4 text-sm text-muted">
          {lastOrder.customerName} · {lastOrder.addressLine}, {lastOrder.city} {lastOrder.pincode}
        </p>
        <Link href="/account" className="mt-4 inline-block text-sm underline-offset-4 hover:underline">
          Open this order in your account
        </Link>
      </aside>
    </div>
  );
}
