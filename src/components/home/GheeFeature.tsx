"use client";

import { useCart } from "@/components/providers/Providers";
import { useCatalogProducts } from "@/lib/catalogStore";
import { formatINR } from "@/lib/format";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function GheeFeature() {
  const catalog = useCatalogProducts();
  const product = catalog.find((item) => item.id === "p-ghee-500") ?? catalog.find((item) => item.category === "ghee");
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  if (!product) return null;

  function add() {
    addItem({ productId: product!.id, quantity: 1, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <section className="shell py-16 md:py-24">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-square overflow-hidden bg-paper-2 lift lg:col-span-7">
          <Image
            src="/images/brand/gir-ghee-kitchen.jpg"
            alt={product.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>
        <div className="lg:col-span-5">
          <p className="kicker">The heart of the kitchen</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">Made for the everyday table.</h2>
          <p className="mt-5 font-display text-3xl tracking-[-0.03em]">{product.name}</p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{product.description}</p>
          <p className="mt-5 font-display text-3xl tracking-[-0.03em]">
            {formatINR(product.price)}
            <span className="ml-2 font-sans text-base text-muted">/ {product.unit}</span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={add}
              className={`inline-flex h-12 items-center justify-center gap-2 px-5 text-sm tracking-wide text-cream ${
                added ? "bg-ink" : "bg-green hover:bg-green-2"
              }`}
            >
              {added ? <Check size={16} strokeWidth={2.5} /> : null}
              {added ? "Added" : "Add to cart"}
            </button>
            <Link href={`/product/${product.slug}`} className="inline-flex h-12 items-center justify-center border border-ink/15 px-5 text-sm hover:bg-white">
              View the jar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
