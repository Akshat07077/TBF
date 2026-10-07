"use client";

import { useCart } from "@/components/providers/Providers";
import { Stars } from "@/components/ui/Stars";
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
    <article className="flex flex-col">
      <Link href={`/product/${product.slug}`} aria-label={product.name} className="relative block aspect-[4/5] overflow-hidden bg-paper-2">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.03] hover:scale-[1.03]"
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
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>
      <div className="mt-2">
        <Stars rating={product.rating} reviews={product.reviews} />
      </div>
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
        {product.subscriptionAvailable && product.available ? (
          <Link href={`/subscription?product=${product.slug}`} className="text-muted hover:text-ink">
            Subscribe
          </Link>
        ) : null}
      </div>
    </article>
  );
}
