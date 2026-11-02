"use client";

import { useCart } from "@/components/providers/Providers";
import { cn, formatINR } from "@/lib/format";
import { cardBadge, cardCompareAt, cardHighlights, savePercent } from "@/lib/productCard";
import { defaultSizeVariant, productSizeVariants, variantPrice } from "@/lib/productVariants";
import { useWishlist } from "@/lib/wishlistStore";
import type { Product } from "@/types";
import { Check, Crown, Heart, Leaf, ShoppingCart, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type MouseEvent } from "react";

function HighlightIcon({ index }: { index: number }) {
  if (index === 0) return <Leaf size={14} className="text-green" aria-hidden />;
  if (index === 1) return <Sparkles size={14} className="text-gold" aria-hidden />;
  return <Check size={14} className="text-green" strokeWidth={2.5} aria-hidden />;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const variants = useMemo(() => productSizeVariants(product), [product]);
  const [sizeId, setSizeId] = useState(defaultSizeVariant(product).id);
  const [added, setAdded] = useState(false);
  const wish = has(product.id);
  const badge = cardBadge(product);
  const highlights = cardHighlights(product);
  const selected = variants.find((item) => item.id === sizeId) ?? variants[0]!;
  const price = variantPrice(product.price, selected);
  const compareAtBase = cardCompareAt(product);
  const compareAt = compareAtBase ? variantPrice(compareAtBase, selected) : undefined;
  const save = compareAt ? savePercent(price, compareAt) : 0;

  function pickSize(id: typeof sizeId, event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setSizeId(id);
  }

  function add(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (!product.available) return;
    addItem({ productId: product.id, quantity: 1, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function toggleWish(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    toggle(product.id);
  }

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line/60 bg-white shadow-[0_12px_32px_-18px_rgba(28,25,21,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(28,25,21,0.4)]">
      <div className="relative shrink-0 overflow-hidden bg-[#f3ebe0]">
        <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] w-full overflow-hidden sm:aspect-[4/3]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03]"
            unoptimized={product.image.startsWith("data:")}
          />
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

      <div className="hidden grid-cols-3 border-b border-line/70 bg-cream/60 px-1.5 py-2.5 sm:grid sm:px-2 sm:py-3">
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

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3.5">
        <Link href={`/product/${product.slug}`} className="min-w-0">
          <h3 className="font-display text-[0.98rem] leading-[1.15] tracking-[-0.03em] text-ink transition group-hover:text-green sm:text-[1.35rem]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>
        </Link>

        <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-muted sm:mt-2 sm:gap-1.5 sm:text-[13px]">
          <Star size={12} className="fill-gold text-gold" aria-hidden />
          <span className="font-medium tabular-nums text-ink">{product.rating.toFixed(1)}</span>
          <span className="hidden tabular-nums sm:inline">
            ({product.reviews.toLocaleString("en-IN")} {product.reviews === 1 ? "review" : "reviews"})
          </span>
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-1.5 sm:mt-2.5 sm:gap-2">
          <p className="font-display text-[1.2rem] leading-none tracking-[-0.03em] tabular-nums text-ink sm:text-[1.7rem]">
            {formatINR(price)}
          </p>
          {compareAt ? (
            <>
              <p className="text-xs tabular-nums text-muted line-through sm:text-sm">{formatINR(compareAt)}</p>
              {save > 0 ? (
                <span className="rounded-full bg-[#f3d7b0] px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-[#8a5a1c] sm:px-2 sm:text-[11px]">
                  Save {save}%
                </span>
              ) : null}
            </>
          ) : null}
          <span className="text-[10px] text-muted sm:text-xs">/ {selected.label}</span>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-3">
          <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={`${product.name} size`}>
            {variants.map((variant) => {
              const selectedSize = variant.id === selected.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedSize}
                  onClick={(event) => pickSize(variant.id, event)}
                  className={cn(
                    "rounded-lg border px-1 py-2 text-center transition",
                    selectedSize
                      ? "border-green bg-green/5 ring-1 ring-green"
                      : "border-line bg-[#f4efe6] hover:border-gold/45",
                  )}
                >
                  <span className="block text-[11px] font-medium leading-none text-ink sm:text-xs">{variant.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={add}
            disabled={!product.available || added}
            className={`inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-medium tracking-wide transition disabled:cursor-not-allowed sm:h-11 sm:text-sm ${
              added
                ? "bg-ink text-cream"
                : "bg-green text-cream hover:bg-green-2 disabled:opacity-40"
            }`}
          >
            {added ? <Check size={15} strokeWidth={2.5} /> : <ShoppingCart size={15} />}
            <span className="truncate">{added ? `Added · ${selected.label}` : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
