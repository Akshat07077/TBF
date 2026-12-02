"use client";

import { useCart } from "@/components/providers/Providers";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { businessConfig } from "@/lib/businessConfig";
import { formatINR, frequencyLabel } from "@/lib/format";
import { productSizeVariants, variantPrice } from "@/lib/productVariants";
import { fireCartSpark } from "@/lib/sparkAnimation";
import { useCatalogProducts } from "@/lib/catalogStore";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

/* ─── Shared animation variants ─────────────────────────────────────────────── */
const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

const drawerVariants = {
  hidden:  { x: "100%", opacity: 0.8 },
  visible: { x: "0%",   opacity: 1,   transition: { type: "spring" as const, stiffness: 340, damping: 32, mass: 0.8 } },
  exit:    { x: "100%", opacity: 0,   transition: { duration: 0.22, ease: "easeIn" as const } },
};

const lineVariants = {
  hidden:  { opacity: 0, x: 24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 28, delay: i * 0.04 },
  }),
  exit:    { opacity: 0, x: -16, transition: { duration: 0.15 } },
};

/* ─── Animated number for subtotal/total ────────────────────────────────────── */
function AnimatedNumber({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
      className="tabular-nums"
    >
      {formatINR(value)}
    </motion.span>
  );
}

/* ─── OrderSummary (used on cart page + checkout sidebar too) ───────────────── */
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
          <AnimatePresence initial={false}>
            {lines.map((line) => (
              <motion.li
                key={line.id}
                variants={lineVariants}
                custom={lines.indexOf(line)}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                className="flex gap-2.5 py-3 sm:gap-3 sm:py-4"
              >
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-paper-2 sm:h-16 sm:w-14">
                  <Image src={line.product.image} alt={line.product.imageAlt} fill className="object-cover" sizes="56px" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-1 text-[13px] font-medium leading-tight sm:text-sm">{line.product.name}</p>
                      <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                        {(() => {
                          if (line.sizeId) {
                            const v = productSizeVariants(line.product).find((s) => s.id === line.sizeId);
                            if (v) return v.label + (line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : "");
                          }
                          return line.product.unit + (line.mode === "subscribe" ? ` · ${frequencyLabel(line.frequency)}` : "");
                        })()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      aria-label={`Remove ${line.product.name}`}
                      className="flex-shrink-0 text-muted transition hover:text-ink"
                    >
                      <X size={15} />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <QuantitySelector
                      value={line.quantity}
                      min={0}
                      onChange={(value) => updateQty(line.id, value)}
                      label={line.product.name}
                    />
                    <span className="text-[13px] font-medium tabular-nums sm:text-sm">
                      <AnimatedNumber value={line.lineTotal} />
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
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

      <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm sm:mt-5 sm:space-y-2 sm:pt-4">
        <div className="flex justify-between text-[13px] sm:text-sm">
          <dt className="text-muted">Subtotal</dt>
          <dd><AnimatedNumber value={subtotal} /></dd>
        </div>
        <div className="flex justify-between text-[13px] sm:text-sm">
          <dt className="text-muted">Delivery</dt>
          <dd className="tabular-nums">{delivery === 0 ? "Free" : formatINR(delivery)}</dd>
        </div>
        <div className="flex justify-between pt-1.5 text-sm font-medium sm:pt-2 sm:text-base">
          <dt>Total</dt>
          <dd><AnimatedNumber value={total} /></dd>
        </div>
      </dl>
      {cta ? <div className="mt-5">{cta}</div> : null}
    </div>
  );
}

/* ─── Empty state with bestsellers ─────────────────────────────────────────── */
function EmptyState({ closeCart }: { closeCart: () => void }) {
  const { addItem } = useCart();
  const catalog = useCatalogProducts();
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Pick top 3 bestsellers / featured products
  const picks = catalog
    .filter((p) => p.available && (p.badge === "bestseller" || p.featured))
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { delay: 0.1, duration: 0.3 } }}
      className="py-8"
    >
      <p className="font-display text-3xl">The basket is empty.</p>
      <Link
        href="/shop"
        onClick={closeCart}
        className="mt-2 inline-block text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        Browse all products →
      </Link>

      {picks.length > 0 && (
        <div className="mt-7">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c18a43]">
            Best sellers
          </p>
          <ul className="space-y-3">
            {picks.map((product, i) => {
              const variant = productSizeVariants(product)[0]!;
              const price = variantPrice(product.price, variant);
              return (
                <li key={product.id} className="flex items-center gap-3 rounded-xl border border-line bg-white p-2.5 shadow-sm">
                  {/* Image */}
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-[#ede3d1]"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="56px"
                      className="object-contain object-center p-1"
                    />
                  </Link>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${product.slug}`} onClick={closeCart}>
                      <p className="line-clamp-1 text-[13px] font-medium text-ink hover:text-[#6b3e2e]">
                        {product.name}
                      </p>
                    </Link>
                    <p className="mt-0.5 text-[12px] font-semibold text-ink">
                      {formatINR(price)}
                      <span className="ml-1 font-normal text-muted">/ {variant.label}</span>
                    </p>
                  </div>

                  {/* Quick-add button */}
                  <button
                    ref={(el) => { btnRefs.current[i] = el; }}
                    type="button"
                    onClick={(e) => {
                      addItem({ productId: product.id, quantity: 1, mode: "once", sizeId: variant.id });
                      if (btnRefs.current[i]) fireCartSpark(btnRefs.current[i]!);
                    }}
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#6b5f3a] text-cream transition hover:bg-[#47291f]"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingCart size={15} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </motion.div>
  );
}

/* ─── CartDrawer ────────────────────────────────────────────────────────────── */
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="absolute inset-0 bg-ink/40"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          />

          {/* Drawer panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your basket"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-y-0 right-0 flex w-[88vw] flex-col bg-cream shadow-[-20px_0_60px_rgba(28,25,21,0.22)] sm:w-full sm:max-w-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5 sm:py-4">
              <h2 className="font-display text-xl tracking-[-0.03em] sm:text-2xl">Your basket</h2>
              <motion.button
                type="button"
                onClick={closeCart}
                aria-label="Close"
                whileHover={{ rotate: 90, scale: 1.1 }}
                transition={{ duration: 0.18 }}
                className="grid h-9 w-9 place-items-center text-muted hover:text-ink sm:h-10 sm:w-10"
              >
                <X size={17} />
              </motion.button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5">
              {summary.lines.length === 0 ? (
                <EmptyState closeCart={closeCart} />
              ) : (
                <OrderSummary
                  cta={
                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      <Link
                        href="/checkout"
                        onClick={closeCart}
                        className="inline-flex h-11 items-center justify-center bg-green text-sm text-cream transition hover:bg-green-2 sm:h-12"
                      >
                        Proceed to checkout
                      </Link>
                      <Link href="/cart" onClick={closeCart} className="text-center text-xs text-muted hover:text-ink sm:text-sm">
                        Review cart page
                      </Link>
                    </div>
                  }
                />
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
