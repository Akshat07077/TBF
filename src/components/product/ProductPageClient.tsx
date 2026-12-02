"use client";

import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductRail } from "@/components/product/ProductRail";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductStoryGallery } from "@/components/product/ProductStoryGallery";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { relatedProducts } from "@/lib/catalog";
import { useCatalogProducts } from "@/lib/catalogStore";
import { productStoryFrames } from "@/lib/gallery";
import type { Product } from "@/types";
import { RefreshCw, Truck, Package } from "lucide-react";
import Link from "next/link";

/* ── About detail pill ───────────────────────────────────────────────────────── */
function DetailPill({ text }: { text: string }) {
  const lower = text.toLowerCase();
  let icon = "◆";
  if (lower.includes("method") || lower.includes("bilona")) icon = "◈";
  else if (lower.includes("breed")) icon = "◉";
  else if (lower.includes("content") || lower.includes("bottle") || lower.includes("jar")) icon = "◎";

  return (
    <li className="flex items-start gap-3 border-b border-[#f0e8d8] pb-3 last:border-0 last:pb-0">
      <span className="mt-0.5 text-[#c18a43] text-[11px]">{icon}</span>
      <span className="text-[14px] leading-snug text-ink-soft">{text}</span>
    </li>
  );
}

/* ── Info card ───────────────────────────────────────────────────────────────── */
function InfoCard({
  icon, title, text,
}: {
  icon: React.ReactNode; title: string; text: string;
}) {
  return (
    <div className="border-l-2 border-[#c18a43]/30 py-1 pl-5">
      <div className="flex items-center gap-2 text-[#c18a43]">
        {icon}
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">{title}</p>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export function ProductPageClient({
  slug,
  initialProduct,
}: {
  slug: string;
  initialProduct?: Product;
}) {
  const catalog = useCatalogProducts();
  const product =
    catalog.find((p) => p.slug === slug) ??
    (initialProduct?.slug === slug ? initialProduct : undefined);

  if (!product) {
    return (
      <div className="shell py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#c18a43]">Product not found</p>
        <h1 className="mt-3 font-display text-4xl text-ink">
          This product is no longer in the catalog.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          It may have been removed, or the link is old.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex h-11 items-center rounded-xl bg-[#6b5f3a] px-6 text-sm text-cream hover:bg-[#47291f]"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const related = relatedProducts(product, 6, catalog);
  const also =
    related.length > 0
      ? related
      : catalog
          .filter(
            (p) =>
              p.id !== product.id &&
              (p.category === "ghee" || p.category === "oils" || p.featured),
          )
          .slice(0, 4);
  const storyFrames = productStoryFrames(product);

  return (
    <div>
      {/* ── Product details ────────────────────────────────────────── */}
      <div className="shell py-7 md:py-12">
        <ProductDetails product={product} />
      </div>

      {/* ── About this product ─────────────────────────────────────── */}
      <section
        id="description"
        className="scroll-mt-20 border-t border-[#e8dfc8] bg-white"
      >
        <div className="shell py-12 md:py-16">

          {/* Section label */}
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">
            About this product
          </p>

          {/* Asymmetric 2-col layout */}
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

            {/* Left: long-form about text */}
            <div>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                {product.name}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-ink-soft sm:text-base">
                {product.about ?? product.summary ?? product.description}
              </p>

              {/* Detail bullets */}
              {product.details.length > 0 && (
                <ul className="mt-7 space-y-3">
                  {product.details.map((d) => (
                    <DetailPill key={d} text={d} />
                  ))}
                </ul>
              )}
            </div>

            {/* Right: delivery / kitchen / subscription info */}
            <div className="space-y-7">
              <InfoCard
                icon={<Package size={14} />}
                title="In the kitchen"
                text={product.summary ?? product.description}
              />
              <InfoCard
                icon={<Truck size={14} />}
                title="How it arrives"
                text="Packed carefully for delivery to your address after you place the order. Glass jars are sealed and padded for safe transit."
              />
              {product.subscriptionAvailable ? (
                <InfoCard
                  icon={<RefreshCw size={14} />}
                  title="Set a subscription"
                  text="Subscribe weekly or monthly and pause or skip anytime from your account — no commitment required."
                />
              ) : (
                <InfoCard
                  icon={<RefreshCw size={14} />}
                  title="Order again easily"
                  text="Order again from the shop whenever the kitchen runs low. We keep stock updated in real time."
                />
              )}
            </div>
          </div>

          {/* Story gallery */}
          {storyFrames.length > 0 && (
            <div className="mt-12">
              <ProductStoryGallery frames={storyFrames} />
            </div>
          )}
        </div>
      </section>

      {/* ── Reviews ────────────────────────────────────────────────── */}
      <section className="border-t border-[#e8dfc8] bg-[#faf8f4]">
        <div className="shell py-12 md:py-16">
          <ProductReviews
            productId={product.id}
            rating={product.rating}
            reviewCount={product.reviews}
          />
        </div>
      </section>

      <MarqueeStrip />

      <div className="bg-cream">
        <ProductRail
          products={also}
          eyebrow="Also from the kitchen"
          title="You may also like."
        />
      </div>
    </div>
  );
}
