"use client";

import { DeliveryInfo } from "@/components/delivery/DeliveryInfo";
import { useCart } from "@/components/providers/Providers";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Stars } from "@/components/ui/Stars";
import { productWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import { formatINR } from "@/lib/format";
import { productGallery } from "@/lib/gallery";
import type { Product } from "@/types";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ProductDetails({ product }: { product: Product }) {
  const { addItem } = useCart();
  const gallery = productGallery(product);
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function add() {
    addItem({ productId: product.id, quantity, mode: "once" });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div>
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span aria-hidden>/</span>
        <Link href={`/categories/${product.category}`} className="capitalize hover:text-ink">
          {product.category.replace("-", " ")}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="relative z-0 min-w-0 lg:col-span-7">
          <div className="relative isolate aspect-square w-full overflow-hidden border border-line bg-[#f3ebe0]">
            <Image
              src={gallery[active] ?? product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain object-center p-5 sm:p-8"
            />
            {product.subscriptionAvailable && product.available ? (
              <span className="absolute left-4 top-4 z-10 bg-cream/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-gold">
                Subscription available
              </span>
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <ul className="mt-3 grid grid-cols-4 gap-2">
              {gallery.map((src, index) => (
                <li key={src} className="min-w-0">
                  <button
                    type="button"
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                    className={`relative aspect-square w-full overflow-hidden border bg-[#f3ebe0] ${
                      active === index ? "border-gold ring-1 ring-gold" : "border-line"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-contain object-center p-2" sizes="120px" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="border border-line/80 bg-cream px-5 py-6 sm:px-6 sm:py-7 lg:sticky lg:top-24 lg:col-span-5 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{product.category.replace("-", " ")}</p>
          <h1 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-ink">{product.name}</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            {product.summary ?? product.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Stars rating={product.rating} reviews={product.reviews} />
            <a href="#reviews" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              Read reviews
            </a>
          </div>
          <p className="mt-5 font-display text-4xl tracking-[-0.03em]">
            {formatINR(product.price)}
            <span className="ml-2 font-sans text-base text-muted">/ {product.unit}</span>
          </p>
          <a href="#description" className="mt-3 inline-block text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            Read full description
          </a>

          <div className="mt-6">
            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted">Quantity</p>
            <QuantitySelector value={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-6">
            <DeliveryInfo />
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button type="button" onClick={add} disabled={!product.available} className={`w-full ${added ? "bg-ink hover:bg-ink" : ""}`}>
              {product.available ? (
                added ? (
                  <span className="inline-flex items-center gap-2">
                    <Check size={16} strokeWidth={2.5} />
                    Added
                  </span>
                ) : (
                  "Add to cart"
                )
              ) : (
                "Out of stock"
              )}
            </Button>
            {product.subscriptionAvailable && product.available ? (
              <Button href="/subscription" variant="secondary" className="w-full">
                Set a subscription
              </Button>
            ) : null}
            <a
              href={whatsappHref(productWhatsappMessage(product.name, product.unit))}
              target="_blank"
              rel="noreferrer"
              className="text-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Order on WhatsApp
            </a>
          </div>

          <ul className="mt-8 space-y-3 border-t border-line pt-6">
            {product.details.map((detail) => (
              <li key={detail} className="flex gap-3 text-sm text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
