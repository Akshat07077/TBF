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
import { Check, Heart, MessageCircle, Package, RefreshCw, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

/* Detail icon mapping based on keyword */
function DetailIcon({ text }: { text: string }) {
  const lower = text.toLowerCase();
  if (lower.includes("method") || lower.includes("bilona")) return <span className="text-[#c18a43]">◈</span>;
  if (lower.includes("breed") || lower.includes("cow") || lower.includes("buffalo")) return <span className="text-[#c18a43]">◉</span>;
  if (lower.includes("content") || lower.includes("bottle") || lower.includes("jar")) return <Package size={13} className="text-[#c18a43] flex-shrink-0 mt-0.5" />;
  return <span className="mt-[5px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c18a43]" />;
}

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
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-[12px] text-muted" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span aria-hidden className="text-line">/</span>
        <Link href={`/categories/${product.category}`} className="capitalize hover:text-ink">
          {product.category}
        </Link>
        <span aria-hidden className="text-line">/</span>
        <span className="line-clamp-1 text-ink">{product.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">

        {/* ── Gallery ──────────────────────────────────────────────── */}
        <div className="relative min-w-0 lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#e8dfc8] bg-[#f5ede0] sm:aspect-square">
            <Image
              src={gallery[active] ?? product.image}
              alt={product.imageAlt}
              fill priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-opacity duration-300"
              unoptimized={(gallery[active] ?? product.image).startsWith("data:")}
            />

            {/* Badges */}
            {product.badge === "bestseller" && (
              <span className="absolute left-3 top-3 rounded-full bg-[#c18a43] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm">
                Bestseller
              </span>
            )}
            {product.badge === "new" && (
              <span className="absolute left-3 top-3 rounded-full border border-green/30 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-green shadow-sm">
                New arrival
              </span>
            )}
            {save > 0 && (
              <span className="absolute left-3 top-3 rounded-full bg-[#6b3e2e] px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
                {save}% off
              </span>
            )}

            {/* Wishlist */}
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-[#e8dfc8] bg-white/95 shadow-sm transition hover:border-[#c18a43]"
            >
              <Heart size={16} className={wished ? "fill-clay text-clay" : "text-muted"} aria-hidden />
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
                    className={`relative aspect-square w-full overflow-hidden rounded-xl border bg-[#f5ede0] transition ${
                      active === i ? "border-[#c18a43] ring-1 ring-[#c18a43]" : "border-[#e8dfc8] hover:border-[#c18a43]/50"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-cover object-center" sizes="100px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Buy card ─────────────────────────────────────────────── */}
        <div className="rounded-2xl border border-[#e8dfc8] bg-white px-5 py-6 shadow-[0_8px_32px_-16px_rgba(71,41,31,0.15)] sm:px-6 sm:py-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">

          {/* Category + name */}
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">
            {product.category}
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(1.7rem,3.8vw,2.8rem)] leading-[1.1] tracking-[-0.025em] text-ink">
            {product.name}
          </h1>

          {/* Summary */}
          <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
            {product.summary ?? product.description}
          </p>

          {/* Rating */}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} reviews={product.reviews} />
            <a href="#reviews" className="text-[12px] text-muted underline-offset-2 hover:text-ink hover:underline">
              {product.reviews.toLocaleString("en-IN")} reviews
            </a>
          </div>

          {/* Price */}
          <div className="mt-5 flex flex-wrap items-baseline gap-2 border-t border-[#f0e8d8] pt-4">
            <span className="font-display text-[2.2rem] font-semibold leading-none tracking-[-0.03em] text-ink">
              {formatINR(price)}
            </span>
            {compareAt && (
              <span className="text-base tabular-nums text-muted line-through">{formatINR(compareAt)}</span>
            )}
            {save > 0 && (
              <span className="rounded-full bg-[#f3d7b0] px-2 py-0.5 text-[11px] font-semibold text-[#7a4a10]">
                Save {save}%
              </span>
            )}
            <span className="text-[13px] text-muted">/ {selected.label}</span>
          </div>

          {/* Stock status */}
          <p className={`mt-1.5 text-[12px] font-medium ${
            !product.available ? "text-clay" :
            lowStock ? "text-[#c18a43]" : "text-green"
          }`}>
            {!product.available ? "Out of stock" :
             lowStock ? `Only ${product.stock} left` : "In stock · Ready to ship"}
          </p>

          {/* Size selector */}
          <div className="mt-5">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Select size</p>
            <div className="flex flex-wrap gap-2">
              {variants.map((v) => {
                const vPrice = variantPrice(product.price, v);
                const isActive = sizeId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSizeId(v.id)}
                    className={`rounded-lg border px-3.5 py-2 text-[13px] font-medium transition ${
                      isActive
                        ? "border-[#c18a43] bg-[#faf6ef] text-ink"
                        : "border-[#e8dfc8] bg-white text-muted hover:border-[#c18a43]/50 hover:text-ink"
                    }`}
                  >
                    {v.label}
                    <span className="ml-1.5 text-[12px] opacity-70">{formatINR(vPrice)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pincode checker */}
          <div className="mt-4">
            <PincodeChecker />
          </div>

          {/* Add to cart */}
          <div className="mt-4 flex flex-col gap-2.5">
            <button
              ref={addBtnRef}
              type="button"
              onClick={add}
              disabled={!product.available}
              className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                added
                  ? "bg-[#47291f] text-cream"
                  : "bg-[#6b5f3a] text-cream hover:bg-[#47291f] active:scale-[0.98]"
              }`}
            >
              {added ? (
                <>
                  <Check size={16} strokeWidth={2.5} />
                  Added to cart · {selected.label}
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  {product.available ? `Add to cart · ${selected.label}` : "Out of stock"}
                </>
              )}
            </button>

            {product.subscriptionAvailable && product.available && (
              <Link
                href="/subscription"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#c18a43]/50 bg-[#faf6ef] text-sm font-medium text-[#6b3e2e] transition hover:bg-[#f3d7b0]"
              >
                <RefreshCw size={14} />
                Set up subscription
              </Link>
            )}

            <a
              href={whatsappHref(productWhatsappMessage(product.name, selected.label))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-full items-center justify-center gap-2 text-[13px] text-muted transition hover:text-ink"
            >
              <MessageCircle size={14} />
              Order on WhatsApp
            </a>
          </div>

          {/* Key details */}
          {product.details.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-[#f0e8d8] pt-5">
              {product.details.slice(0, 5).map((detail) => (
                <li key={detail} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
                  <DetailIcon text={detail} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          <a
            href="#description"
            className="mt-4 inline-block text-[12px] text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            Read full description →
          </a>
        </div>
      </div>
    </div>
  );
}
