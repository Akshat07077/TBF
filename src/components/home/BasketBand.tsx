"use client";

import { useCart } from "@/components/providers/Providers";
import { baskets } from "@/data/site";
import { products } from "@/data/products";
import { formatINR } from "@/lib/format";
import { playAddSound } from "@/lib/sound";
import Image from "next/image";

export function BasketBand() {
  const { addItem, toast } = useCart();

  function addBasket(ids: string[], name: string) {
    ids.forEach((id) => addItem({ productId: id, quantity: 1, mode: "once", silent: true }));
    playAddSound();
    toast(`${name} added`, { href: "/cart", label: "View cart" });
  }

  return (
    <section className="shell py-16 md:py-24">
      <p className="kicker">Curated baskets</p>
      <h2 className="display mt-3 max-w-xl text-[clamp(2rem,4vw,3.4rem)]">A starting basket, ready to order.</h2>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {baskets.map((basket, index) => {
          const items = basket.productIds
            .map((id) => products.find((product) => product.id === id))
            .filter((product): product is NonNullable<typeof product> => Boolean(product));
          const total = items.reduce((sum, item) => sum + item.price, 0);
          const lead = index === 0;
          return (
            <article key={basket.id} className={`flex flex-col lift ${lead ? "bg-green text-cream" : "bg-white"}`}>
              <ul className="grid grid-cols-3 gap-1 p-1">
                {items.map((item) => (
                  <li key={item.id} className="relative aspect-square overflow-hidden bg-paper-2">
                    <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="160px" />
                  </li>
                ))}
              </ul>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl tracking-[-0.03em]">{basket.name}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${lead ? "text-cream/75" : "text-muted"}`}>{basket.text}</p>
                <p className={`mt-4 text-sm ${lead ? "text-cream/60" : "text-muted"}`}>{items.length} essentials</p>
                <p className="mt-1 font-display text-4xl tracking-[-0.03em]">{formatINR(total)}</p>
                <button
                  type="button"
                  onClick={() => addBasket(basket.productIds, basket.name)}
                  className={`mt-5 h-12 text-sm ${lead ? "bg-cream text-green hover:bg-white" : "bg-green text-cream hover:bg-green-2"}`}
                >
                  Add this basket
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
