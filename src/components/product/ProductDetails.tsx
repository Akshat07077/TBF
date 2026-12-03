"use client";

import { PincodeChecker } from "@/components/delivery/PincodeChecker";
import { useCart } from "@/components/providers/Providers";
import { Stars } from "@/components/ui/Stars";
import { productWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import { formatINR } from "@/lib/format";
import { productGallery } from "@/lib/gallery";
import { cardCompareAt, savePercent } from "@/lib/productCard";
import { defaultSizeVariant, productSizeVariants, variantPrice } from "@/lib/productVariants";
import { useWishlist } from "@/lib/wishlistStore";
import type { Product } from "@/types";
import { Check, Heart, MessageCircle, RefreshCw, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

export function ProductDetails({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const gallery = productGallery(product);
  const variants = useMemo(() => productSizeVariants(product), [product]);
  const [active, setActive] = useState(0);
  const [sizeId, setSizeId] = useState(defaultSizeVariant(product).id);
  const [added, setAdded] = useState(false);
  const wished = has(product.id);
  const selected = variants.find((v) => v.id === sizeId) ?? variants[0]!;
  const price = variantPrice(product.price, selected);
  const compareAtBase = cardCompareAt(product);
  const compareAt = compareAtBase ? variantPrice(compareAtBase, selected) : undefined;
  const save = compareAt ? savePercent(price, compareAt) : 0;
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const lowStock = product.stock > 0 && product.stock < 20;

  function add() {
    addItem({ productId: product.id, quantity: 1, mode: "once", sizeId: selected.id });
    if (addBtnRef.current) {
      import("@/lib/sparkAnimation").then(({ fireCartSpark }) => {
        if (addBtnRef.current) fireCartSpark(addBtnRef.current);
      });
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] text-muted" aria-label="Breadcrumb">
        <Link href="/shop" className="transition hover:text-ink">Shop</Link>
        <span aria-hidden className="text-[#d6c9b0]">/</span>
        <Link href={`/categories/${product.category}`} className="capitalize transition hover:text-ink">
          {product.category}
        </Link>
        <span aria-hidden className="text-[#d6c9b0]">/</span>
        <span className="line-clamp-1 text-ink">{product.name}</span>
      </nav>

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">

        {/* ── Gallery ──────────────────────────────────────────────────────── */}
        <div className="relative min-w-0 lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f5ede0] sm:aspect-square">
            <Image
              src={gallery[active] ?? product.image}
              alt={product.imageAlt}
              fill priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-opacity duration-300"
              unoptimized={(gallery[active] ?? product.image).startsWith("data:")}
            />
            {/* Wishlist */}
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              <Heart size={16} className={wished ? "fill-[#c18a43] text-[#c18a43]" : "text-[#9a8878]"} aria-hidden />
            </button>
          </div>

          {/* Thumbnails */}
          {gallery.length > 1 && (
            <ul className="mt-3 grid grid-cols-5 gap-2">
              {gallery.map((src, i) => (
                <li key={src}>
                  <button
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={`relative aspect-square w-full overflow-hidden rounded-lg bg-[#f5ede0] transition-all duration-200 ${
                      active === i
                        ? "ring-1 ring-[#c18a43] ring-offset-1"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-cover object-center" sizes="100px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Buy panel — no container box, pure editorial flow ────────────── */}
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">

          {/* Category + badge row */}
          <div className="flex items-center gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#c18a43]">
              {product.category}
            </p>
            {product.badge === "bestseller" && (
              <span className="rounded-sm bg-[#c18a43] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white">
                Bestseller
              </span>
            )}
            {product.badge === "new" && (
              <span className="rounded-sm border border-[#c18a43]/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#c18a43]">
                New
              </span>
            )}
          </div>

          {/* Product name */}
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.035em] text-[#1e1108]">
            {product.name}
          </h1>

          {/* Summary */}
          <p className="mt-3 max-w-sm text-[14px] leading-[1.7] text-[#7a6a5a]">
            {product.summary ?? product.description}
          </p>

          {/* Rating — inline, minimal */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Stars rating={product.rating} reviews={product.reviews} />
            <span className="text-[#ddd0bc]">·</span>
            <a href="#reviews" className="text-[12px] text-[#c18a43] underline-offset-2 hover:underline">
              {product.reviews.toLocaleString("en-IN")} reviews
            </a>
          </div>

          {/* ── Thin rule ── */}
          <div className="my-5 h-px bg-[#ecdfc8]" />

          {/* ── Price block — no box, just typography ── */}
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-display text-[2.8rem] font-bold leading-none tracking-[-0.045em] text-[#1e1108]">
              {formatINR(price)}
            </span>
            {compareAt && (
              <span className="text-[16px] tabular-nums text-[#b0a090] line-through">{formatINR(compareAt)}</span>
            )}
            <span className="text-[13px] text-[#9a8878]">/ {selected.label}</span>
            {save > 0 && (
              <span className="rounded-sm bg-[#f5e8cc] px-1.5 py-0.5 text-[11px] font-bold text-[#8a5200]">
                −{save}%
              </span>
            )}
          </div>

          {/* Stock — tiny, understated */}
          <p className={`mt-1.5 text-[12px] ${
            !product.available ? "text-red-500" :
            lowStock ? "text-[#b07320]" : "text-[#4a8a60]"
          }`}>
            {!product.available ? "Out of stock" :
             lowStock ? `Only ${product.stock} remaining` : "✓ In stock · Ready to ship"}
          </p>

          {/* ── Size selection ── */}
          <div className="mt-6">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#9a8878]">
              Size
            </p>
            <div className="flex items-start gap-6">
              {variants.map((v) => {
                const vPrice = variantPrice(product.price, v);
                const isActive = sizeId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSizeId(v.id)}
                    className="relative flex flex-col items-start text-left transition-all duration-150"
                  >
                    {/* Label — bold when active, muted otherwise */}
                    <span className={`text-[14px] leading-snug transition-colors duration-150 ${
                      isActive ? "font-bold text-[#1e1108]" : "font-normal text-[#9a8878] hover:text-[#4a3828]"
                    }`}>
                      {v.label}
                    </span>
                    {/* Price — gold when active */}
                    <span className={`mt-0.5 text-[12px] tabular-nums transition-colors duration-150 ${
                      isActive ? "text-[#c18a43]" : "text-[#b8a898]"
                    }`}>
                      {formatINR(vPrice)}
                    </span>
                    {/* Underline — only under active, same width as label */}
                    <span className={`mt-1.5 h-0.5 w-full rounded-full bg-[#c18a43] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Pincode — stripped of its own box, just floats in the flow ── */}
          <div className="mt-5">
            <PincodeChecker />
          </div>

          {/* ── Add to cart — full-width, confident ── */}
          <div className="mt-5">
            <button
              ref={addBtnRef}
              type="button"
              onClick={add}
              disabled={!product.available}
              className={`group relative w-full overflow-hidden py-4 text-[14px] font-bold tracking-[0.04em] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                added
                  ? "bg-[#1e1108] text-[#f0ddb8]"
                  : "bg-[#4a3c1e] text-[#f4ede0] hover:bg-[#1e1108] active:scale-[0.99]"
              }`}
            >
              {/* Subtle sheen */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative flex items-center justify-center gap-2.5">
                {added ? (
                  <><Check size={16} strokeWidth={2.5} />Added · {selected.label}</>
                ) : (
                  <><ShoppingCart size={16} />{product.available ? `Add to cart · ${selected.label}` : "Out of stock"}</>
                )}
              </span>
            </button>

            {/* Subscription — secondary, text-link style */}
            {product.subscriptionAvailable && product.available && (
              <Link
                href="/subscription"
                className="mt-3 flex w-full items-center justify-center gap-2 border border-[#d6c4a0] py-3.5 text-[13px] font-medium text-[#6b4e2a] transition hover:border-[#c18a43] hover:text-[#4a3010]"
              >
                <RefreshCw size={13} />
                Subscribe &amp; save
              </Link>
            )}
          </div>

          {/* ── WhatsApp — small, text only ── */}
          <div className="mt-3 text-center">
            <a
              href={whatsappHref(productWhatsappMessage(product.name, selected.label))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] text-[#9a8878] transition hover:text-[#4a3828]"
            >
              <MessageCircle size={13} />
              Order on WhatsApp
            </a>
          </div>

          {/* ── Thin rule ── */}
          <div className="my-5 h-px bg-[#ecdfc8]" />

          {/* ── Product details — label : value pairs, no bullets ── */}
          {product.details.length > 0 && (
            <dl className="space-y-2">
              {product.details.slice(0, 5).map((detail) => {
                const colonIdx = detail.indexOf(":");
                if (colonIdx === -1) {
                  return (
                    <div key={detail} className="flex gap-3">
                      <span className="text-[12px] text-[#9a8878]">{detail}</span>
                    </div>
                  );
                }
                const label = detail.slice(0, colonIdx).trim();
                const value = detail.slice(colonIdx + 1).trim();
                return (
                  <div key={detail} className="grid grid-cols-[6rem_1fr] gap-2 text-[12.5px]">
                    <dt className="text-[#9a8878]">{label}</dt>
                    <dd className="font-medium text-[#2a1a0e]">{value}</dd>
                  </div>
                );
              })}
            </dl>
          )}

          <a
            href="#description"
            className="mt-4 inline-block text-[12px] text-[#c18a43] underline-offset-2 hover:underline"
          >
            Read full description →
          </a>
        </div>
      </div>
    </div>
  );
}
