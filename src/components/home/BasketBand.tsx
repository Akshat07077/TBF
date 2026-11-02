"use client";

import { useCart } from "@/components/providers/Providers";
import { baskets } from "@/data/site";
import { formatINR } from "@/lib/format";
import { useCatalogProducts } from "@/lib/catalogStore";
import { playAddSound } from "@/lib/sound";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function BasketBand() {
  const catalog = useCatalogProducts();
  const { addItem, toast } = useCart();
  const basket = baskets[0];
  if (!basket) return null;

  const items = basket.productIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  if (items.length === 0) return null;

  const total = items.reduce((sum, item) => sum + item.price, 0);
  const compare = items.reduce((sum, item) => sum + (item.compareAtPrice ?? item.price), 0);
  const save = compare > total ? compare - total : 0;

  function addBasket() {
    basket.productIds.forEach((id) => addItem({ productId: id, quantity: 1, mode: "once", silent: true }));
    playAddSound();
    toast(`${basket.name} added`, { href: "/cart", label: "View cart" });
  }

  return (
    <section className="shell py-16 md:py-20">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_16px_40px_-24px_rgba(28,25,21,0.35)] lg:grid-cols-12">
        <div className="relative min-h-[280px] bg-paper-2 lg:col-span-5 lg:min-h-full">
          <div className="absolute inset-0 grid grid-cols-2 gap-px bg-line">
            {items.slice(0, 4).map((item, index) => (
              <div key={item.id} className={`relative bg-[#f3ebe0] ${index === 0 && items.length === 3 ? "col-span-2" : ""}`}>
                <Image src={item.image} alt={item.imageAlt} fill className="object-contain p-6" sizes="280px" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:col-span-7 lg:py-14">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Bundle offer</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.4rem)]">{basket.name}</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">{basket.text}</p>

          <ul className="mt-6 space-y-2">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-2 text-sm text-ink-soft">
                <Check size={15} className="text-green" strokeWidth={2.5} aria-hidden />
                {item.name}
                <span className="text-muted">· {formatINR(item.price)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-end gap-3">
            <p className="font-display text-4xl tracking-[-0.03em] tabular-nums">{formatINR(total)}</p>
            {save > 0 ? (
              <>
                <p className="pb-1 text-sm text-muted line-through">{formatINR(compare)}</p>
                <span className="mb-1 rounded-full bg-[#f3d7b0] px-2.5 py-1 text-[11px] font-medium text-[#8a5a1c]">
                  Save {formatINR(save)} vs buying alone
                </span>
              </>
            ) : null}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={addBasket} className="inline-flex h-12 items-center justify-center rounded-xl bg-green px-6 text-sm text-cream hover:bg-green-2">
              Add this set to cart
            </button>
            <Link href="/shop?collection=staples" className="inline-flex h-12 items-center justify-center rounded-xl border border-ink/15 px-6 text-sm hover:bg-cream">
              Shop staples separately
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
