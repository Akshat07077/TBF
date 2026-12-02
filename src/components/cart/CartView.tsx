"use client";

import { useCart } from "@/components/providers/Providers";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { businessConfig, whatsappHref } from "@/lib/businessConfig";
import { formatINR, frequencyLabel } from "@/lib/format";
import { productSizeVariants } from "@/lib/productVariants";
import { ShoppingBag, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/* ── Free-delivery progress bar ─────────────────────────────────────────────── */
function DeliveryBar({ subtotal }: { subtotal: number }) {
  const threshold = businessConfig.freeDeliveryThreshold;
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
  const remaining = threshold - subtotal;

  return (
    <div className="rounded-xl border border-[#e8dfc8] bg-[#faf6ef] px-4 py-3">
      <div className="flex items-center justify-between gap-3 text-[12px]">
        <span className="flex items-center gap-1.5 font-medium text-ink">
          <Truck size={13} className="text-[#c18a43]" />
          {remaining > 0 ? (
            <>Add <span className="font-semibold text-[#c18a43]">{formatINR(remaining)}</span> for free delivery</>
          ) : (
            <span className="text-green font-semibold">You've unlocked free delivery 🎉</span>
          )}
        </span>
        <span className="text-muted tabular-nums">{pct}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e8dfc8]">
        <div
          className="h-full rounded-full bg-[#c18a43] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ── Cart line item ──────────────────────────────────────────────────────────── */
function CartLine({
  line,
}: {
  line: ReturnType<typeof useCart>["summary"]["lines"][number];
}) {
  const { updateQty, removeLine } = useCart();

  const sizeLabel = (() => {
    if (line.sizeId) {
      const v = productSizeVariants(line.product).find((s) => s.id === line.sizeId);
      if (v) return v.label;
    }
    return line.product.unit;
  })();

  return (
    <div className="flex gap-4 py-5 sm:gap-5">
      {/* Image */}
      <Link href={`/product/${line.product.slug}`} className="relative h-20 w-18 flex-shrink-0 overflow-hidden rounded-xl bg-[#f0e8d8] sm:h-24 sm:w-20">
        <Image
          src={line.product.image}
          alt={line.product.imageAlt}
          fill
          sizes="80px"
          className="object-contain object-center p-1.5"
        />
      </Link>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/product/${line.product.slug}`}>
              <p className="font-semibold leading-snug text-ink hover:text-[#6b3e2e] sm:text-[15px]">
                {line.product.name}
              </p>
            </Link>
            <p className="mt-0.5 text-[12px] text-muted">
              {sizeLabel}
              {line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : ""}
            </p>
          </div>
          <p className="flex-shrink-0 text-[15px] font-semibold tabular-nums text-ink sm:text-base">
            {formatINR(line.lineTotal)}
          </p>
        </div>

        {/* Qty + remove */}
        <div className="mt-3 flex items-center justify-between">
          <QuantitySelector
            value={line.quantity}
            min={0}
            onChange={(v) => updateQty(line.id, v)}
            label={line.product.name}
          />
          <button
            type="button"
            onClick={() => removeLine(line.id)}
            className="text-[11px] uppercase tracking-[0.12em] text-muted underline-offset-2 hover:text-clay hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Order summary panel ─────────────────────────────────────────────────────── */
function SummaryPanel({
  summary,
  cta,
}: {
  summary: ReturnType<typeof useCart>["summary"];
  cta: React.ReactNode;
}) {
  const { subtotal, delivery, total } = summary;
  return (
    <div className="rounded-2xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
      <h2 className="font-display text-xl tracking-[-0.02em] text-ink">Order summary</h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({summary.lines.reduce((s, l) => s + l.quantity, 0)} items)</dt>
          <dd className="tabular-nums font-medium">{formatINR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd className={delivery === 0 ? "font-medium text-green" : "tabular-nums font-medium"}>
            {delivery === 0 ? "Free" : formatINR(delivery)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-[#e8dfc8] pt-3 text-base font-semibold text-ink">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatINR(total)}</dd>
        </div>
      </dl>

      <div className="mt-5">{cta}</div>

      <p className="mt-4 text-center text-[11px] text-muted">
        Delivery details confirmed after order.
      </p>
    </div>
  );
}

/* ── Empty state ─────────────────────────────────────────────────────────────── */
function EmptyCart() {
  return (
    <div className="py-20 text-center">
      <ShoppingBag size={40} className="mx-auto text-[#d6c9b0]" />
      <h1 className="display mt-5 text-4xl text-ink">Your cart is empty</h1>
      <p className="mt-3 text-muted">Add ghee, oil, or the pantry set to get started.</p>
      <Link
        href="/shop"
        className="mt-7 inline-flex h-11 items-center rounded-full bg-[#6b5f3a] px-7 text-sm font-medium text-cream transition hover:bg-[#47291f]"
      >
        Browse products
      </Link>
    </div>
  );
}

/* ── Main CartView ───────────────────────────────────────────────────────────── */
export function CartView() {
  const { summary } = useCart();

  if (summary.lines.length === 0) return <EmptyCart />;

  const cta = (
    <Link
      href="/checkout"
      className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#6b5f3a] text-sm font-semibold text-cream transition hover:bg-[#47291f]"
    >
      Proceed to checkout →
    </Link>
  );

  return (
    <div>
      {/* Heading */}
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#c18a43]">Your basket</p>
        <h1 className="display mt-2 text-[clamp(2.2rem,5vw,3.8rem)]">
          {summary.lines.reduce((s, l) => s + l.quantity, 0)} item{summary.lines.reduce((s, l) => s + l.quantity, 0) !== 1 ? "s" : ""} in your cart
        </h1>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left — line items */}
        <div>
          {/* Free delivery bar */}
          <DeliveryBar subtotal={summary.subtotal} />

          {/* Items */}
          <div className="mt-2 divide-y divide-[#eee5d6]">
            {summary.lines.map((line) => (
              <CartLine key={line.id} line={line} />
            ))}
          </div>

          {/* Continue shopping */}
          <div className="mt-6 border-t border-[#eee5d6] pt-5">
            <Link href="/shop" className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
              ← Continue shopping
            </Link>
          </div>
        </div>

        {/* Right — summary (desktop) */}
        <aside className="hidden lg:block lg:sticky lg:top-24">
          <SummaryPanel summary={summary} cta={cta} />
          <p className="mt-4 text-center text-[11px] text-muted">
            Need help?{" "}
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
              Chat on WhatsApp
            </a>
          </p>
        </aside>
      </div>

      {/* Mobile sticky checkout bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e8dfc8] bg-cream/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-[11px] text-muted">Total</p>
            <p className="text-base font-bold tabular-nums text-ink">{formatINR(summary.total)}</p>
          </div>
          <Link
            href="/checkout"
            className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#6b5f3a] text-sm font-semibold text-cream transition hover:bg-[#47291f]"
          >
            Checkout →
          </Link>
        </div>
      </div>

      {/* Spacer so content clears sticky bar on mobile */}
      <div className="h-20 lg:hidden" />
    </div>
  );
}
