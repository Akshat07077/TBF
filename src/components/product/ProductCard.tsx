"use client";

import { useCart } from "@/components/providers/Providers";
import { formatINR } from "@/lib/format";
import type { Product } from "@/types";
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function add() {
    addItem({ productId: product.id, quantity: 1, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="group flex flex-col border border-transparent p-1 transition hover:border-line hover:bg-white">
      <Link href={`/product/${product.slug}`} aria-label={product.name} className="relative block aspect-square overflow-hidden bg-paper-2">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        {!product.available ? (
          <span className="absolute left-3 top-3 bg-ink px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-cream">
            Out of stock
          </span>
        ) : null}
      </Link>
      <div className="flex items-baseline justify-between gap-3 pt-3">
        <h3 className="font-display text-[1.2rem] leading-tight tracking-[-0.03em]">
          <Link href={`/product/${product.slug}`} className="hover:text-green">
            {product.name}
          </Link>
        </h3>
        <p className="shrink-0 text-sm tabular-nums">{formatINR(product.price)}</p>
      </div>
      <p className="mt-1 text-sm text-muted">{product.unit}</p>
      {product.subscriptionAvailable && product.available ? (
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold">Subscription available</p>
      ) : null}
      <div className="mt-3 flex items-center gap-4 text-sm">
        <button
          type="button"
          onClick={add}
          disabled={!product.available}
          className="inline-flex items-center gap-1.5 border-b border-ink pb-0.5 font-medium disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={14} />
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
