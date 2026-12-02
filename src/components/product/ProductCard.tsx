"use client";

import { useCart } from "@/components/providers/Providers";
import { formatINR } from "@/lib/format";
import { cardBadge, cardCompareAt, savePercent } from "@/lib/productCard";
import { defaultSizeVariant, productSizeVariants, variantPrice } from "@/lib/productVariants";
import { fireCartSpark } from "@/lib/sparkAnimation";
import { useWishlist } from "@/lib/wishlistStore";
import type { Product } from "@/types";
import { Check, Crown, Heart, Leaf, ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type MouseEvent } from "react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const variants = useMemo(() => productSizeVariants(product), [product]);
  const [sizeId, setSizeId] = useState(defaultSizeVariant(product).id);
  const [added, setAdded] = useState(false);
  const wish = has(product.id);
  const badge = cardBadge(product);
  const selected = variants.find((v) => v.id === sizeId) ?? variants[0]!;
  const price = variantPrice(product.price, selected);
  const compareAtBase = cardCompareAt(product);
  const compareAt = compareAtBase ? variantPrice(compareAtBase, selected) : undefined;
  const save = compareAt ? savePercent(price, compareAt) : 0;

  function add(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!product.available) return;
    addItem({ productId: product.id, quantity: 1, mode: "once", sizeId: selected.id });
    fireCartSpark(e.currentTarget);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function toggleWish(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
  }

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#e8dfc8] bg-white shadow-[0_4px_24px_-8px_rgba(71,41,31,0.13)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c18a43]/60 hover:shadow-[0_16px_40px_-8px_rgba(71,41,31,0.22)]">

      {/* ── Image block ───────────────────────────────────────────── */}
      <div className="relative shrink-0 overflow-hidden bg-[#f5ede0]">
        <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] w-full overflow-hidden">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            unoptimized={product.image.startsWith("data:")}
          />
        </Link>

        {/* Badge — top left */}
        {badge === "bestseller" ? (
          <span className="absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-[#c18a43] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white shadow-md sm:text-[11px]">
            <Crown size={10} aria-hidden />
            Bestseller
          </span>
        ) : badge === "new" ? (
          <span className="absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-green shadow-md sm:text-[11px]">
            <Leaf size={10} aria-hidden />
            New Arrival
          </span>
        ) : !product.available ? (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] tracking-wide text-cream">
            Out of stock
          </span>
        ) : null}

        {/* Save badge — top right circle */}
        {save > 0 && (
          <span className="absolute right-10 top-2.5 z-10 flex h-10 w-10 flex-col items-center justify-center rounded-full bg-[#6b3e2e] text-center leading-none text-white shadow-md">
            <span className="text-[9px] font-bold">Save</span>
            <span className="text-[11px] font-extrabold">{save}%</span>
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={toggleWish}
          aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wish}
          className="absolute right-2.5 top-2.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white hover:text-clay"
        >
          <Heart size={15} className={wish ? "fill-clay text-clay" : "text-muted"} aria-hidden />
        </button>
      </div>

      {/* ── Card body ─────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3 sm:px-4 sm:pb-4 sm:pt-3.5">

        {/* Category label */}
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18a43]">
          {product.category}
        </p>

        {/* Product name */}
        <Link href={`/product/${product.slug}`} className="min-w-0">
          <h3 className="font-display text-[1.05rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink transition group-hover:text-[#6b3e2e] sm:text-[1.2rem]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:text-[12px]">
          {product.summary ?? product.description}
        </p>

        {/* Stars + review count */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                aria-hidden
                className={i < Math.round(product.rating) ? "fill-[#c18a43] text-[#c18a43]" : "fill-[#e8dfc8] text-[#e8dfc8]"}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold tabular-nums text-ink">{product.rating.toFixed(1)}</span>
          <span className="text-[11px] tabular-nums text-muted">
            ({product.reviews.toLocaleString("en-IN")} reviews)
          </span>
        </div>

        {/* Price row */}
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-[1.5rem] font-bold leading-none tabular-nums text-ink sm:text-[1.65rem]">
            {formatINR(price)}
          </span>
          {compareAt && (
            <span className="text-sm tabular-nums text-muted line-through">{formatINR(compareAt)}</span>
          )}
          {save > 0 && (
            <span className="rounded-full bg-[#f3d7b0] px-2 py-0.5 text-[10px] font-semibold text-[#7a4a10]">
              Save {save}%
            </span>
          )}
          <span className="text-[11px] text-muted">/ {selected.label}</span>
        </div>

        {/* Spacer pushes selector+button to bottom */}
        <div className="mt-auto flex flex-col gap-2 pt-3">

          {/* Size selector */}
          <select
            value={sizeId}
            aria-label={`${product.name} size`}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              e.stopPropagation();
              setSizeId(e.target.value as typeof sizeId);
            }}
            className="h-10 w-full appearance-none rounded-lg border border-[#e8dfc8] bg-[#faf6ef] px-3 pr-8 text-[13px] text-ink outline-none transition focus:border-[#c18a43] sm:text-sm"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236f675e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 10px center",
              backgroundSize: "12px",
            }}
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} · {formatINR(variantPrice(product.price, v))}
              </option>
            ))}
          </select>

          {/* Add to Cart button */}
          <button
            type="button"
            onClick={add}
            disabled={!product.available || added}
            className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg text-[13px] font-semibold tracking-wide transition-all duration-200 disabled:cursor-not-allowed sm:text-sm ${
              added
                ? "bg-[#47291f] text-cream"
                : "bg-[#6b5f3a] text-cream hover:bg-[#47291f] active:scale-[0.98] disabled:opacity-50"
            }`}
          >
            {added ? <Check size={15} strokeWidth={2.5} /> : <ShoppingCart size={15} />}
            {added ? `Added · ${selected.label}` : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
