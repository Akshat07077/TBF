"use client";

import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductRail } from "@/components/product/ProductRail";
import { ProductReviews } from "@/components/product/ProductReviews";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { relatedProducts } from "@/lib/catalog";
import { useCatalogProducts } from "@/lib/catalogStore";
import type { Product } from "@/types";
import Link from "next/link";

export function ProductPageClient({ slug, initialProduct }: { slug: string; initialProduct?: Product }) {
  const catalog = useCatalogProducts();
  const product = catalog.find((item) => item.slug === slug) ?? (initialProduct?.slug === slug ? initialProduct : undefined);

  if (!product) {
    return (
      <div className="shell py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Product not found</p>
        <h1 className="display mt-3 text-4xl">This product is no longer in the catalog.</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">It may have been removed in the CMS, or the link is old.</p>
        <Link href="/shop" className="mt-6 inline-flex h-12 items-center bg-green px-5 text-sm text-cream hover:bg-green-2">
          Back to shop
        </Link>
      </div>
    );
  }

  const related = relatedProducts(product, 6, catalog);
  const also =
    related.length > 0
      ? related
      : catalog.filter((item) => item.id !== product.id && (item.category === "ghee" || item.category === "oils" || item.featured)).slice(0, 4);

  return (
    <div>
      <div className="shell py-8 md:py-12">
        <ProductDetails product={product} />

        <section id="description" className="scroll-mt-28 mt-16 border-t border-line pt-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker">Description</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3rem)]">About this product.</h2>
            </div>
            <div className="max-w-2xl lg:col-span-8">
              <p className="text-lg leading-relaxed text-ink-soft">{product.about ?? product.summary ?? product.description}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.details.map((detail) => (
                  <li key={detail} className="border border-line bg-white px-4 py-3 text-sm text-ink-soft">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 border-t border-line pt-12 md:grid-cols-3">
          {[
            { title: "In the kitchen", text: product.summary ?? product.description },
            { title: "How it arrives", text: "Packed carefully for delivery to your address after you place the order." },
            {
              title: "Repeat when you need",
              text: product.subscriptionAvailable
                ? "Set a weekly or monthly subscription, then pause or skip from your account."
                : "Order again from the shop whenever the kitchen runs low.",
            },
          ].map((block) => (
            <article key={block.title} className="bg-white p-5 lift">
              <h2 className="font-display text-2xl tracking-[-0.03em]">{block.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{block.text}</p>
            </article>
          ))}
        </section>

        <ProductReviews productId={product.id} rating={product.rating} reviewCount={product.reviews} />
      </div>

      <MarqueeStrip />

      <div className="bg-cream">
        <ProductRail products={also} eyebrow="Also from the kitchen" title="You may also like." />
      </div>
    </div>
  );
}
