"use client";

import { useCart } from "@/components/providers/Providers";
import { morningBasketIds, products } from "@/data/products";
import { formatINR } from "@/lib/format";
import Image from "next/image";

export function BasketBand() {
  const { addItem, toast } = useCart();
  const items = morningBasketIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const total = items.reduce((sum, item) => sum + item.price, 0);

  function addBasket() {
    items.forEach((item) => addItem({ productId: item.id, quantity: 1, mode: "once", silent: true }));
    toast("Ghee and oil added", { href: "/cart", label: "View cart" });
  }

  return (
    <section className="shell py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">A starting basket</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Ghee and oil, together.</h2>
          <p className="mt-4 text-muted">A jar of ghee, mustard oil, and sesame oil. One click puts them in the cart. Change quantities before checkout.</p>
          <p className="mt-6 font-display text-3xl tracking-[-0.03em]">{formatINR(total)}</p>
          <button type="button" onClick={addBasket} className="mt-5 h-12 bg-green px-5 text-sm text-cream hover:bg-green-2">
            Add this basket
          </button>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
          {items.map((item) => (
            <li key={item.id} className="bg-white">
              <div className="relative aspect-square">
                <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="200px" />
              </div>
              <div className="px-3 py-3">
                <p className="font-medium leading-tight">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{formatINR(item.price)} · {item.unit}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
