"use client";

import { useCart } from "@/components/providers/Providers";
import { formatINR } from "@/lib/format";
import { cardBadge, cardCompareAt, cardHighlights, savePercent } from "@/lib/productCard";
import type { Product } from "@/types";
import {
  Check,
  Crown,
  Heart,
  Leaf,
  Minus,
  Plus,
  ShoppingCart,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";

function HighlightIcon({ index }: { index: number }) {
  if (index === 0) return <Leaf size={14} className="text-green" aria-hidden />;
  if (index === 1) return <Sparkles size={14} className="text-gold" aria-hidden />;
  return <Check size={14} className="text-green" strokeWidth={2.5} aria-hidden />;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);
  const brandShot = product.image.startsWith("/images/brand/") || product.image.startsWith("data:");
  const badge = cardBadge(product);
  const highlights = cardHighlights(product);
  const compareAt = cardCompareAt(product);
  const save = compareAt ? savePercent(product.price, compareAt) : 0;

  function bump(delta: number, event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setQty((current) => Math.max(1, Math.min(99, current + delta)));
  }

  function add(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (!product.available) return;
    addItem({ productId: product.id, quantity: qty, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function toggleWish(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setWish((v) => !v);
  }

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line/60 bg-white shadow-[0_12px_32px_-18px_rgba(28,25,21,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(28,25,21,0.4)]">
      <div className="relative shrink-0 overflow-hidden bg-[#f3ebe0]">
        <Link href={`/product/${product.slug}`} className="relative block aspect-[5/4] w-full overflow-hidden sm:aspect-[4/3]">
          <div className={brandShot ? "absolute inset-[10%] sm:inset-[12%]" : "absolute inset-0"}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`transition duration-700 ease-out group-hover:scale-[1.03] ${
                brandShot ? "object-contain object-center" : "object-cover"
              }`}
              unoptimized={product.image.startsWith("data:")}
            />
          </div>
        </Link>

        {badge === "bestseller" ? (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#d4a017] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white shadow-sm sm:text-[11px]">
            <Crown size={11} aria-hidden />
            Bestseller
          </span>
        ) : badge === "new" ? (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-green/20 bg-white/95 px-2.5 py-1 text-[10px] font-medium tracking-wide text-green shadow-sm sm:text-[11px]">
            <Leaf size={11} aria-hidden />
            New Arrival
          </span>
        ) : !product.available ? (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-ink px-2.5 py-1 text-[10px] tracking-wide text-cream">
            Out of stock
          </span>
        ) : null}

        <button
          type="button"
          onClick={toggleWish}
          aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wish}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-line/70 bg-white/95 text-ink shadow-sm transition hover:border-gold hover:text-clay"
        >
          <Heart size={16} className={wish ? "fill-clay text-clay" : ""} aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-3 border-b border-line/70 bg-cream/60 px-1.5 py-2.5 sm:px-2 sm:py-3">
        {highlights.map((label, index) => (
          <div
            key={label}
            className={`flex flex-col items-center gap-1 px-1 text-center ${index > 0 ? "border-l border-line/80" : ""}`}
          >
            <HighlightIcon index={index} />
            <span className="line-clamp-2 text-[9px] leading-tight text-ink-soft sm:text-[10px]">{label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3 sm:px-4 sm:pb-4 sm:pt-3.5">
        <Link href={`/product/${product.slug}`} className="min-w-0">
          <h3 className="font-display text-[1.15rem] leading-[1.15] tracking-[-0.03em] text-ink transition group-hover:text-green sm:text-[1.35rem]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>
        </Link>

        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px] text-muted sm:text-[13px]">
          <Star size={13} className="fill-gold text-gold" aria-hidden />
          <span className="font-medium tabular-nums text-ink">{product.rating.toFixed(1)}</span>
          <span className="tabular-nums">
            ({product.reviews.toLocaleString("en-IN")} {product.reviews === 1 ? "review" : "reviews"})
          </span>
        </p>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
          <p className="font-display text-[1.45rem] leading-none tracking-[-0.03em] tabular-nums text-ink sm:text-[1.7rem]">
            {formatINR(product.price)}
          </p>
          {compareAt ? (
            <>
              <p className="text-sm tabular-nums text-muted line-through">{formatINR(compareAt)}</p>
              {save > 0 ? (
                <span className="rounded-full bg-[#f3d7b0] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#8a5a1c] sm:text-[11px]">
                  Save {save}%
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-xs text-muted">/ {product.unit}</span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3.5 sm:gap-2.5">
          <div className="inline-flex h-10 shrink-0 items-center rounded-full border border-line bg-[#f4efe6] px-1 sm:h-11">
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full text-ink transition hover:bg-white disabled:opacity-40"
              onClick={(e) => bump(-1, e)}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="min-w-6 text-center text-sm font-medium tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full text-ink transition hover:bg-white"
              onClick={(e) => bump(1, e)}
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={add}
            disabled={!product.available || added}
            className={`inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-[13px] font-medium tracking-wide transition disabled:cursor-not-allowed sm:h-11 sm:gap-2 sm:text-sm ${
              added
                ? "bg-ink text-cream"
                : "bg-green text-cream hover:bg-green-2 disabled:opacity-40"
            }`}
          >
            {added ? <Check size={15} strokeWidth={2.5} /> : <ShoppingCart size={15} />}
            <span className="truncate">{added ? "Added" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
