"use client";

import { OrderSummary } from "@/components/cart/CartDrawer";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/Providers";
import Link from "next/link";

export function CartView() {
  const { summary } = useCart();
  if (summary.lines.length === 0) {
    return (
      <div className="py-16">
        <h1 className="display text-5xl">Your cart is empty.</h1>
        <p className="mt-3 text-muted">Add milk, vegetables, or a morning basket.</p>
        <Button href="/shop" className="mt-6">Shop fresh</Button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr]">
      <div>
        <h1 className="display text-[clamp(2.6rem,5vw,4.2rem)]">Your cart</h1>
        <OrderSummary showLines />
      </div>
      <aside className="border border-line bg-white p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl">Ready to place it</h2>
        <p className="mt-2 text-sm text-muted">Delivery and the total update as you change quantities.</p>
        <Link href="/checkout" className="mt-5 inline-flex h-12 w-full items-center justify-center bg-green text-cream">
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}
