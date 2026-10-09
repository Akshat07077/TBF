import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductRail } from "@/components/product/ProductRail";
import { ProductReviews } from "@/components/product/ProductReviews";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { products } from "@/data/products";
import { getProduct, relatedProducts } from "@/lib/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedProducts(product, 6);
  const also = related.length > 0
    ? related
    : products.filter((item) => item.id !== product.id && (item.category === "ghee" || item.category === "oils" || item.featured)).slice(0, 4);

  return (
    <div>
      <div className="shell py-8 md:py-12">
        <ProductDetails product={product} />

        <section className="mt-16 grid gap-6 border-t border-line pt-12 md:grid-cols-3">
          {[
            { title: "In the kitchen", text: product.description },
            { title: "How it arrives", text: "Packed for the delivery window you choose at checkout. Morning and evening slots are available." },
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
