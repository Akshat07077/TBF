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
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#e8dfc8] bg-white shadow-[0_4px_16px_-6px_rgba(71,41,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c18a43]/60 hover:shadow-[0_14px_32px_-6px_rgba(71,41,31,0.2)] sm:rounded-2xl">

      {/* Gold sweep line — animates left→right on hover */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 z-10 h-[3px] w-full origin-left scale-x-0 rounded-t-xl bg-gradient-to-r from-[#c18a43] via-[#f0ddb8] to-[#c18a43] transition-transform duration-[380ms] ease-out group-hover:scale-x-100"
      />

      {/* ── Image ──────────────────────────────────────────────────── */}
      <div className="relative shrink-0 bg-white transition-colors duration-500 [@media(hover:hover)]:group-hover:bg-[#ede3d1]">
        <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] w-full overflow-hidden p-3 sm:p-4">
          <div className="relative h-full w-full overflow-hidden rounded-lg">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              unoptimized={product.image.startsWith("data:")}
            />
          </div>
        </Link>

        {/* Badge — top left */}
        {badge === "bestseller" ? (
          <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-0.5 rounded-full bg-[#c18a43] px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-white shadow sm:left-2.5 sm:top-2.5 sm:gap-1 sm:px-2.5 sm:py-1 sm:text-[10px]">
            <Crown size={8} className="sm:hidden" aria-hidden />
            <Crown size={10} className="hidden sm:block" aria-hidden />
            Bestseller
          </span>
        ) : badge === "new" ? (
          <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-0.5 rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-green shadow sm:left-2.5 sm:top-2.5 sm:gap-1 sm:px-2.5 sm:py-1 sm:text-[10px]">
            <Leaf size={8} className="sm:hidden" aria-hidden />
            <Leaf size={10} className="hidden sm:block" aria-hidden />
            New Arrival
          </span>
        ) : !product.available ? (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-ink/80 px-2 py-0.5 text-[9px] tracking-wide text-cream sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:py-1 sm:text-[10px]">
            Out of stock
          </span>
        ) : null}

        {/* Save disc — only on sm+ to avoid crowding on tiny cards */}
        {save > 0 && (
          <span className="absolute right-8 top-2 z-10 hidden h-8 w-8 flex-col items-center justify-center rounded-full bg-[#6b3e2e] text-center leading-none text-white shadow sm:right-9 sm:top-2.5 sm:flex sm:h-10 sm:w-10">
            <span className="text-[8px] font-bold sm:text-[9px]">Save</span>
            <span className="text-[10px] font-extrabold sm:text-[11px]">{save}%</span>
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={toggleWish}
          aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wish}
          className="absolute right-1.5 top-1.5 z-10 grid h-7 w-7 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white hover:text-clay sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
        >
          <Heart size={13} className={wish ? "fill-clay text-clay" : "text-muted"} aria-hidden />
        </button>
      </div>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2 sm:px-4 sm:pb-4 sm:pt-3.5">

        {/* Category */}
        <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c18a43] sm:mb-1 sm:text-[10px]">
          {product.category}
        </p>

        {/* Name */}
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-[0.85rem] font-semibold leading-[1.2] tracking-[-0.01em] text-ink transition group-hover:text-[#6b3e2e] sm:text-[1.05rem]">
            <span className="line-clamp-2">{product.name}</span>
          </h3>
        </Link>

        {/* Description — hidden on mobile */}
        <p className="mt-1 hidden line-clamp-2 text-[11px] leading-relaxed text-muted sm:block sm:text-[12px]">
          {product.summary ?? product.description}
        </p>

        {/* Stars */}
        <div className="mt-1.5 flex items-center gap-1 sm:mt-2 sm:gap-1.5">
          <div className="flex items-center gap-px">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                aria-hidden
                className={`sm:hidden ${i < Math.round(product.rating) ? "fill-[#c18a43] text-[#c18a43]" : "fill-[#e8dfc8] text-[#e8dfc8]"}`}
              />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={`sm-${i}`}
                size={12}
                aria-hidden
                className={`hidden sm:block ${i < Math.round(product.rating) ? "fill-[#c18a43] text-[#c18a43]" : "fill-[#e8dfc8] text-[#e8dfc8]"}`}
              />
            ))}
          </div>
          <span className="text-[10px] font-semibold tabular-nums text-ink sm:text-[11px]">
            {product.rating.toFixed(1)}
          </span>
          <span className="hidden text-[11px] tabular-nums text-muted sm:inline">
            ({product.reviews.toLocaleString("en-IN")} reviews)
          </span>
          {/* Mobile: compact review count */}
          <span className="text-[9px] tabular-nums text-muted sm:hidden">
            ({product.reviews > 999 ? `${(product.reviews / 1000).toFixed(1)}k` : product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:mt-2.5 sm:gap-x-2">
          <span className="font-display text-[1.15rem] font-bold leading-none tabular-nums text-ink sm:text-[1.5rem]">
            {formatINR(price)}
          </span>
          {compareAt && (
            <span className="text-[11px] tabular-nums text-muted line-through sm:text-sm">
              {formatINR(compareAt)}
            </span>
          )}
          {/* Save badge on mobile (since disc is hidden) */}
          {save > 0 && (
            <span className="rounded-full bg-[#f3d7b0] px-1.5 py-0.5 text-[9px] font-semibold text-[#7a4a10] sm:hidden">
              -{save}%
            </span>
          )}
          {save > 0 && (
            <span className="hidden rounded-full bg-[#f3d7b0] px-2 py-0.5 text-[10px] font-semibold text-[#7a4a10] sm:inline">
              Save {save}%
            </span>
          )}
          <span className="text-[9px] text-muted sm:text-[11px]">/ {selected.label}</span>
        </div>

        {/* Controls */}
        <div className="mt-auto flex flex-col gap-1.5 pt-2 sm:gap-2 sm:pt-3">

          {/* Size selector */}
          <select
            value={sizeId}
            aria-label={`${product.name} size`}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              e.stopPropagation();
              setSizeId(e.target.value as typeof sizeId);
            }}
            className="h-8 w-full appearance-none rounded-lg border border-[#e8dfc8] bg-[#faf6ef] px-2.5 pr-7 text-[11px] text-ink outline-none transition focus:border-[#c18a43] sm:h-10 sm:px-3 sm:pr-8 sm:text-sm"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%236f675e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 8px center",
              backgroundSize: "10px",
            }}
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} · {formatINR(variantPrice(product.price, v))}
              </option>
            ))}
          </select>

          {/* Add to Cart */}
          <button
            type="button"
            onClick={add}
            disabled={!product.available || added}
            className={`inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-200 disabled:cursor-not-allowed sm:h-11 sm:gap-2 sm:text-sm ${
              added
                ? "bg-[#47291f] text-cream"
                : "bg-[#6b5f3a] text-cream hover:bg-[#47291f] active:scale-[0.98] disabled:opacity-50"
            }`}
          >
            {added
              ? <Check size={13} strokeWidth={2.5} />
              : <ShoppingCart size={13} className="sm:hidden" />}
            {!added && <ShoppingCart size={15} className="hidden sm:block" />}
            <span className="truncate">
              {added ? `Added` : "Add to Cart"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
