"use client";

import { useCart } from "@/components/providers/Providers";
import { formatINR } from "@/lib/format";
import type { Product } from "@/types";
import { Check, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const brandShot = product.image.startsWith("/images/brand/");

  function add(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    addItem({ productId: product.id, quantity: 1, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="group flex h-full flex-col bg-[#fbf7f1] transition duration-500 hover:-translate-y-1.5">
      <Link href={`/product/${product.slug}`} className="flex h-full flex-col">
        <div className="relative overflow-hidden border border-line/70 bg-[#f6efe4] transition group-hover:border-gold/45">
          <div className={`relative ${brandShot ? "aspect-[4/5] p-4 sm:p-5" : "aspect-[4/5]"}`}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className={`transition duration-700 ease-out group-hover:scale-[1.03] ${
                brandShot ? "object-contain p-2 sm:p-3" : "object-cover"
              }`}
            />
          </div>

          {!product.available ? (
            <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cream">
              Out of stock
            </span>
          ) : product.subscriptionAvailable ? (
            <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-gold shadow-sm backdrop-blur">
              Subscribe
            </span>
          ) : null}

          <span className="absolute right-3 top-3 inline-flex items-center gap-1 bg-white/90 px-2 py-1 text-[11px] text-ink shadow-sm backdrop-blur">
            <Star size={11} className="fill-gold text-gold" aria-hidden />
            <span className="tabular-nums">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col border border-t-0 border-line/70 bg-white px-3.5 pb-3.5 pt-4 transition group-hover:border-gold/45 sm:px-4 sm:pb-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{product.unit}</p>
          <h3 className="mt-1.5 font-display text-[1.15rem] leading-[1.2] tracking-[-0.03em] text-ink transition group-hover:text-green sm:text-[1.3rem]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="font-display text-[1.65rem] leading-none tracking-[-0.03em] tabular-nums">
              {formatINR(product.price)}
            </p>
            <button
              type="button"
              onClick={add}
              disabled={!product.available || added}
              className={`inline-flex h-10 min-w-[7.5rem] items-center justify-center gap-1.5 px-3 text-sm tracking-wide transition disabled:cursor-not-allowed ${
                added
                  ? "bg-ink text-cream"
                  : "bg-green text-cream hover:bg-green-2 disabled:opacity-40"
              }`}
            >
              {added ? <Check size={15} strokeWidth={2.5} /> : <Plus size={14} />}
              {added ? "Added" : "Add"}
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
