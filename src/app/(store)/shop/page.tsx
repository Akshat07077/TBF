import { ShopBrowser } from "@/components/shop/ShopBrowser";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse ghee, oils, and the rest of the kitchen list from Three Brothers Farms.",
};

export default function ShopPage() {
  return (
    <div className="shell py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">The shop</p>
      <h1 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)]">Ghee, oil, and the kitchen list.</h1>
      <p className="mt-4 max-w-xl text-muted">Search, filter by category or price, and sort the list. Out-of-stock items stay visible so you can see the catalog state.</p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted">Opening the shop…</p>}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
