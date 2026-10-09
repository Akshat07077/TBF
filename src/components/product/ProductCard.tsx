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
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden bg-[#fbf7f1] transition duration-500 md:hover:-translate-y-1">
      <Link href={`/product/${product.slug}`} className="flex h-full min-h-0 w-full flex-col">
        <div className="relative shrink-0 overflow-hidden border border-line/70 bg-[#f6efe4] transition group-hover:border-gold/45">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {brandShot ? (
              <div className="absolute inset-[12%] sm:inset-[14%]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain object-center transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
            )}
          </div>

          {!product.available ? (
            <span className="absolute left-2 top-2 z-10 bg-ink px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-cream sm:left-3 sm:top-3 sm:text-[10px]">
              Out of stock
            </span>
          ) : product.subscriptionAvailable ? (
            <span className="absolute left-2 top-2 z-10 bg-white/90 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-gold shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:text-[10px]">
              Subscribe
            </span>
          ) : null}

          <span className="absolute right-2 top-2 z-10 inline-flex items-center gap-0.5 bg-white/90 px-1.5 py-1 text-[10px] text-ink shadow-sm backdrop-blur sm:right-3 sm:top-3 sm:gap-1 sm:px-2 sm:text-[11px]">
            <Star size={10} className="fill-gold text-gold" aria-hidden />
            <span className="tabular-nums">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col border border-t-0 border-line/70 bg-white px-2.5 pb-2.5 pt-3 sm:px-4 sm:pb-4 sm:pt-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">{product.unit}</p>

          <h3 className="mt-1 h-[2.4rem] font-display text-[1.05rem] leading-[1.15] tracking-[-0.03em] text-ink transition group-hover:text-green sm:mt-1.5 sm:h-[2.86rem] sm:text-[1.25rem] sm:leading-[1.15]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>

          <p className="mt-1.5 h-[2.4rem] line-clamp-2 text-[12px] leading-snug text-muted sm:mt-2 sm:h-[2.6rem] sm:text-sm sm:leading-relaxed">
            {product.description}
          </p>

          <div className="mt-auto flex flex-col gap-2 pt-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-4">
            <p className="font-display text-[1.35rem] leading-none tracking-[-0.03em] tabular-nums sm:text-[1.65rem]">
              {formatINR(product.price)}
            </p>
            <button
              type="button"
              onClick={add}
              disabled={!product.available || added}
              className={`inline-flex h-9 w-full items-center justify-center gap-1.5 text-[13px] tracking-wide transition disabled:cursor-not-allowed sm:h-10 sm:w-auto sm:min-w-[7rem] sm:px-3 sm:text-sm ${
                added
                  ? "bg-ink text-cream"
                  : "bg-green text-cream hover:bg-green-2 disabled:opacity-40"
              }`}
            >
              {added ? <Check size={14} strokeWidth={2.5} /> : <Plus size={13} />}
              {added ? "Added" : "Add"}
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
