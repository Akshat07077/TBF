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
import { Check, Heart, MessageCircle, RefreshCw, ShoppingCart, Zap } from "lucide-react";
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

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">

        {/* ── Gallery ──────────────────────────────────────────────── */}
        <div className="relative min-w-0 lg:col-span-7">
          {/* Main image */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#e8dfc8] bg-[#f5ede0] sm:aspect-square">
            <Image
              src={gallery[active] ?? product.image}
              alt={product.imageAlt}
              fill priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-opacity duration-300"
              unoptimized={(gallery[active] ?? product.image).startsWith("data:")}
            />
            {/* Badge */}
            {product.badge === "bestseller" && (
              <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#c18a43] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
                <Zap size={9} className="fill-white" /> Bestseller
              </span>
            )}
            {product.badge === "new" && (
              <span className="absolute left-3 top-3 z-10 rounded-full border border-[#d6c9b0] bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-green shadow">
                New arrival
              </span>
            )}
            {/* Wishlist */}
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-[#e8dfc8] bg-white/95 shadow-sm transition hover:border-[#c18a43] hover:shadow-md"
            >
              <Heart size={16} className={wished ? "fill-[#c18a43] text-[#c18a43]" : "text-muted"} aria-hidden />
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
                    className={`relative aspect-square w-full overflow-hidden rounded-xl border bg-[#f5ede0] transition-all duration-200 ${
                      active === i
                        ? "border-[#c18a43] shadow-[0_0_0_2px_rgba(193,138,67,0.25)]"
                        : "border-[#e8dfc8] hover:border-[#c18a43]/60"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-cover object-center" sizes="100px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Buy panel ────────────────────────────────────────────── */}
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div className="rounded-2xl border border-[#e8dfc8] bg-white px-5 py-6 shadow-[0_4px_24px_-8px_rgba(71,41,31,0.12)] sm:px-6 sm:py-7">

            {/* Category kicker */}
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c18a43]">
              {product.category}
            </p>

            {/* Product name */}
            <h1 className="mt-1.5 font-display text-[clamp(1.65rem,3.6vw,2.6rem)] leading-[1.08] tracking-[-0.03em] text-[#2a1a0e]">
              {product.name}
            </h1>

            {/* Summary */}
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted">
              {product.summary ?? product.description}
            </p>

            {/* Rating row */}
            <div className="mt-3 flex flex-wrap items-center gap-2.5 border-b border-[#f0e8d8] pb-4">
              <Stars rating={product.rating} reviews={product.reviews} />
              <span className="text-[#d6c9b0]">·</span>
              <a
                href="#reviews"
                className="text-[12px] font-medium text-[#c18a43] underline-offset-2 hover:underline"
              >
                {product.reviews.toLocaleString("en-IN")} reviews
              </a>
            </div>

            {/* ── Pricing ── */}
            <div className="mt-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                {/* Primary price */}
                <span className="font-display text-[2.6rem] font-bold leading-none tracking-[-0.04em] text-[#2a1a0e]">
                  {formatINR(price)}
                </span>
                {/* Strikethrough */}
                {compareAt && (
                  <span className="text-[15px] tabular-nums text-muted line-through">{formatINR(compareAt)}</span>
                )}
                {/* Per-unit */}
                <span className="text-[13px] text-muted">/ {selected.label}</span>
              </div>

              {/* Save badge below */}
              {save > 0 && (
                <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#fdf0dc] px-2 py-0.5">
                  <span className="text-[11px] font-bold text-[#a85c00]">Save {save}%</span>
                  <span className="text-[10px] text-[#c18a43]">on this order</span>
                </div>
              )}

              {/* Stock */}
              <p className={`mt-2 flex items-center gap-1.5 text-[12px] font-medium ${
                !product.available ? "text-red-500" :
                lowStock ? "text-[#b07320]" : "text-[#2d7a4f]"
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${
                  !product.available ? "bg-red-500" :
                  lowStock ? "bg-[#c18a43]" : "bg-[#2d7a4f]"
                }`} />
                {!product.available ? "Out of stock" :
                 lowStock ? `Only ${product.stock} left` : "In stock · Ready to ship"}
              </p>
            </div>

            {/* ── Size selector ── */}
            <div className="mt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b5f3a]">Select size</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => {
                  const vPrice = variantPrice(product.price, v);
                  const isActive = sizeId === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSizeId(v.id)}
                      className={`group relative flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                        isActive
                          ? "border-[#c18a43] bg-[#fdf8ef] shadow-[0_0_0_1px_rgba(193,138,67,0.4)]"
                          : "border-[#e8dfc8] bg-white hover:border-[#c18a43]/60 hover:bg-[#fdf8ef]/50"
                      }`}
                    >
                      <span className={`text-[13px] font-semibold ${isActive ? "text-[#2a1a0e]" : "text-ink"}`}>
                        {v.label}
                      </span>
                      <span className={`text-[12px] ${isActive ? "text-[#c18a43]" : "text-muted"}`}>
                        {formatINR(vPrice)}
                      </span>
                      {isActive && (
                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#c18a43]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Pincode checker ── */}
            <div className="mt-4">
              <PincodeChecker />
            </div>

            {/* ── CTA buttons ── */}
            <div className="mt-4 space-y-2.5">
              {/* Add to cart — primary */}
              <button
                ref={addBtnRef}
                type="button"
                onClick={add}
                disabled={!product.available}
                className={`group relative inline-flex h-13 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl text-[14px] font-bold tracking-wide shadow-[0_4px_16px_-4px_rgba(71,41,31,0.35)] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                  added
                    ? "bg-[#2a1a0e] text-cream"
                    : "bg-[#5c4f2a] text-cream hover:bg-[#3d3318] hover:shadow-[0_6px_20px_-4px_rgba(71,41,31,0.45)] active:scale-[0.985]"
                }`}
                style={{ height: "52px" }}
              >
                {/* Shine sweep on hover */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/8 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                {added ? (
                  <>
                    <Check size={17} strokeWidth={2.5} />
                    Added to cart · {selected.label}
                  </>
                ) : (
                  <>
                    <ShoppingCart size={17} />
                    {product.available ? `Add to cart · ${selected.label}` : "Out of stock"}
                  </>
                )}
              </button>

              {/* Subscription — secondary */}
              {product.subscriptionAvailable && product.available && (
                <Link
                  href="/subscription"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#c18a43]/40 bg-transparent text-[13px] font-semibold text-[#6b3e2e] transition-all duration-200 hover:border-[#c18a43] hover:bg-[#fdf8ef]"
                >
                  <RefreshCw size={14} />
                  Set up subscription
                </Link>
              )}

              {/* WhatsApp — tertiary */}
              <a
                href={whatsappHref(productWhatsappMessage(product.name, selected.label))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 text-[12.5px] font-medium text-muted transition hover:text-ink"
              >
                <MessageCircle size={14} />
                Order on WhatsApp
              </a>
            </div>

            {/* ── Key details ── */}
            {product.details.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#f0e8d8] pt-5">
                {product.details.slice(0, 5).map((detail) => {
                  const [label, ...rest] = detail.split(":");
                  const value = rest.join(":").trim();
                  return (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span className="mt-[5px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c18a43]" />
                      <span className="text-[13px] text-ink-soft">
                        {value ? (
                          <>
                            <span className="font-semibold text-ink">{label}:</span> {value}
                          </>
                        ) : detail}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            <a
              href="#description"
              className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-[#c18a43] underline-offset-2 hover:underline"
            >
              Read full description →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
