"use client";

import { PincodeChecker } from "@/components/delivery/PincodeChecker";
import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { productWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import { formatINR } from "@/lib/format";
import { productGallery } from "@/lib/gallery";
import { cardCompareAt, savePercent } from "@/lib/productCard";
import { defaultSizeVariant, productSizeVariants, variantPrice } from "@/lib/productVariants";
import { useWishlist } from "@/lib/wishlistStore";
import type { Product } from "@/types";
import { Check, Heart } from "lucide-react";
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
  const selected = variants.find((item) => item.id === sizeId) ?? variants[0]!;
  const price = variantPrice(product.price, selected);
  const compareAtBase = cardCompareAt(product);
  const compareAt = compareAtBase ? variantPrice(compareAtBase, selected) : undefined;
  const save = compareAt ? savePercent(price, compareAt) : 0;
  const addBtnRef = useRef<HTMLButtonElement>(null);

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
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span aria-hidden>/</span>
        <Link href={`/categories/${product.category}`} className="capitalize hover:text-ink">
          {product.category.replace("-", " ")}
        </Link>
        <span aria-hidden>/</span>
        <span className="line-clamp-1 text-ink">{product.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-0 min-w-0 lg:col-span-7">
          <div className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-[#f3ebe0] sm:aspect-square">
            <Image
              src={gallery[active] ?? product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
              unoptimized={(gallery[active] ?? product.image).startsWith("data:")}
            />
            {product.subscriptionAvailable && product.available ? (
              <span className="absolute left-3 top-3 z-10 rounded-full bg-cream/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-gold shadow-sm">
                Subscription
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-line/70 bg-white/95 text-ink shadow-sm transition hover:border-gold"
            >
              <Heart size={17} className={wished ? "fill-clay text-clay" : ""} aria-hidden />
            </button>
          </div>
          {gallery.length > 1 ? (
            <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {gallery.map((src, index) => (
                <li key={src} className="min-w-0">
                  <button
                    type="button"
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                    className={`relative aspect-square w-full overflow-hidden rounded-xl border bg-[#f3ebe0] ${
                      active === index ? "border-gold ring-1 ring-gold" : "border-line"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-cover object-center" sizes="120px" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="rounded-2xl border border-line/80 bg-white px-5 py-6 shadow-[0_14px_36px_-24px_rgba(28,25,21,0.35)] sm:px-6 sm:py-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{product.category.replace("-", " ")}</p>
          <h1 className="display mt-2 text-[clamp(2rem,4.2vw,3.2rem)] text-ink">{product.name}</h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft sm:mt-4 sm:text-base">
            {product.summary ?? product.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} reviews={product.reviews} />
            <a href="#reviews" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              Read reviews
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-2">
            <p className="font-display text-4xl tracking-[-0.03em]">{formatINR(price)}</p>
            {compareAt ? (
              <>
                <p className="text-base tabular-nums text-muted line-through">{formatINR(compareAt)}</p>
                {save > 0 ? (
                  <span className="rounded-full bg-[#f3d7b0] px-2 py-0.5 text-[11px] font-medium text-[#8a5a1c]">
                    Save {save}%
                  </span>
                ) : null}
              </>
            ) : null}
            <span className="text-base text-muted">/ {selected.label}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{product.available ? "In stock" : "Out of stock"}</p>

          <div className="mt-6 flex flex-col gap-3">
            <div>
              <p className="mb-2.5 text-[11px] uppercase tracking-[0.16em] text-muted">Size</p>
              <label className="block">
                <span className="sr-only">Choose size</span>
                <select
                  value={sizeId}
                  onChange={(event) => setSizeId(event.target.value as typeof sizeId)}
                  className="h-12 w-full appearance-none rounded-full border border-line bg-cream/80 bg-[length:14px] bg-[position:right_14px_center] bg-no-repeat px-4 pr-10 text-sm text-ink outline-none transition focus:border-green"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%236f675e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  }}
                >
                  {variants.map((variant) => (
                    <option key={variant.id} value={variant.id}>
                      {variant.label} — {formatINR(variantPrice(product.price, variant))}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <PincodeChecker />

            <Button ref={addBtnRef} type="button" onClick={add} disabled={!product.available} className={`w-full rounded-full ${added ? "bg-ink hover:bg-ink" : ""}`}>
              {product.available ? (
                added ? (
                  <span className="inline-flex items-center gap-2">
                    <Check size={16} strokeWidth={2.5} />
                    Added · {selected.label}
                  </span>
                ) : (
                  `Add to cart · ${selected.label}`
                )
              ) : (
                "Out of stock"
              )}
            </Button>
            {product.subscriptionAvailable && product.available ? (
              <Button href="/subscription" variant="secondary" className="w-full rounded-full">
                Set a subscription
              </Button>
            ) : null}
            <a
              href={whatsappHref(productWhatsappMessage(product.name, selected.label))}
              target="_blank"
              rel="noreferrer"
              className="text-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Order on WhatsApp
            </a>
          </div>

          <ul className="mt-7 space-y-2.5 border-t border-line pt-5">
            {product.details.slice(0, 4).map((detail) => (
              <li key={detail} className="flex gap-3 text-sm text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {detail}
              </li>
            ))}
          </ul>
          <a href="#description" className="mt-4 inline-block text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            Read full description →
          </a>
        </div>
      </div>
    </div>
  );
}
