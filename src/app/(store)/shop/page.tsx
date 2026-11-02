import { ShopBrowser } from "@/components/shop/ShopBrowser";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop A2 bilona ghee, cold-pressed oils, and kitchen staples from Three Brothers Farms.",
};

export default function ShopPage() {
  return (
    <div className="shell py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Shop</p>
      <h1 className="display mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)]">From the farm kitchen.</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
        A2 bilona ghee, cold-pressed oils, and the pantry staples for everyday cooking. Filter by category or price — out-of-stock items stay listed so you can see what is waiting on the next batch.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted">Opening the shop…</p>}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
