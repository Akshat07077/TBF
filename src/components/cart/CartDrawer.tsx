"use client";

import { useCart } from "@/components/providers/Providers";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { businessConfig } from "@/lib/businessConfig";
import { formatINR, frequencyLabel } from "@/lib/format";
import { productSizeVariants } from "@/lib/productVariants";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export function OrderSummary({
  cta,
  showLines = true,
}: {
  cta?: React.ReactNode;
  showLines?: boolean;
}) {
  const { summary, updateQty, removeLine } = useCart();
  const { lines, subtotal, delivery, total, amountToFree } = summary;

  return (
    <div>
      {showLines ? (
        <ul className="divide-y divide-line">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-3 py-4">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-paper-2">
                <Image src={line.product.image} alt={line.product.imageAlt} fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium leading-tight">{line.product.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {(() => {
                        // Show selected variant label; fall back to product.unit for server-loaded lines
                        if (line.sizeId) {
                          const v = productSizeVariants(line.product).find((s) => s.id === line.sizeId);
                          if (v) return v.label + (line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : "");
                        }
                        return line.product.unit + (line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : "");
                      })()}
                    </p>
                  </div>
                  <button type="button" onClick={() => removeLine(line.id)} aria-label={`Remove ${line.product.name}`} className="text-muted hover:text-ink">
                    <X size={16} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <QuantitySelector value={line.quantity} min={0} onChange={(value) => updateQty(line.id, value)} label={line.product.name} />
                  <p className="text-sm tabular-nums">{formatINR(line.lineTotal)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {subtotal > 0 && amountToFree > 0 ? (
        <p className="mt-4 text-sm text-ink-soft">
          Add {formatINR(amountToFree)} more for free delivery
        </p>
      ) : null}
      {subtotal >= businessConfig.freeDeliveryThreshold && subtotal > 0 ? (
        <p className="mt-4 text-sm text-green">This order has free delivery.</p>
      ) : null}

      <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatINR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd className="tabular-nums">{delivery === 0 ? "Free" : formatINR(delivery)}</dd>
        </div>
        <div className="flex justify-between pt-2 text-base font-medium">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatINR(total)}</dd>
        </div>
      </dl>
      {cta ? <div className="mt-5">{cta}</div> : null}
    </div>
  );
}

export function CartDrawer() {
  const { isOpen, closeCart, summary } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Close cart" onClick={closeCart} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your basket"
        className="drawer-in absolute inset-y-0 right-0 flex w-3/4 flex-col bg-cream shadow-[-20px_0_60px_rgba(28,25,21,0.18)] sm:w-full sm:max-w-md"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl tracking-[-0.03em]">Your basket</h2>
          <button type="button" onClick={closeCart} aria-label="Close" className="grid h-10 w-10 place-items-center">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5">
          {summary.lines.length === 0 ? (
            <div className="py-16">
              <p className="font-display text-3xl">The basket is empty.</p>
              <Link href="/shop" onClick={closeCart} className="mt-4 inline-block text-sm underline-offset-4 hover:underline">
                Shop fresh
              </Link>
            </div>
          ) : (
            <OrderSummary
              cta={
                <div className="flex flex-col gap-3">
                  <Link href="/checkout" onClick={closeCart} className="inline-flex h-12 items-center justify-center bg-green text-cream hover:bg-green-2">
                    Proceed to checkout
                  </Link>
                  <Link href="/cart" onClick={closeCart} className="text-center text-sm text-muted hover:text-ink">
                    Review cart page
                  </Link>
                </div>
              }
            />
          )}
        </div>
      </aside>
    </div>
  );
}
