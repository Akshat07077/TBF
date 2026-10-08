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
    <article className="group flex flex-col bg-white lift">
      <Link href={`/product/${product.slug}`} aria-label={product.name} className="relative block aspect-[4/5] overflow-hidden bg-[#f6efe4]">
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
        {product.subscriptionAvailable && product.available ? (
          <span className="absolute bottom-3 left-3 bg-cream/95 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-gold">
            Subscription
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-0 p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[1.15rem] leading-tight tracking-[-0.03em] sm:text-[1.35rem]">
            <Link href={`/product/${product.slug}`} className="hover:text-green">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 font-display text-lg tabular-nums tracking-[-0.03em]">{formatINR(product.price)}</p>
        </div>
        <p className="mt-1 text-sm text-muted">{product.unit}</p>
        <p className="mt-2 mb-4 line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>
        <button
          type="button"
          onClick={add}
          disabled={!product.available}
          className="mt-auto inline-flex h-11 items-center justify-center gap-1.5 bg-green pt-0 text-sm text-cream transition hover:bg-green-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={14} />
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
