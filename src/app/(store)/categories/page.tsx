import { ProductRail } from "@/components/product/ProductRail";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { categoryCount, staples } from "@/lib/catalog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Categories",
  description: "Shop ghee, mustard oil, sesame oil, and everyday kitchen staples from Three Brothers Farms.",
};

const railIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame"];

export default function CategoriesPage() {
  const railProducts = railIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className="relative overflow-hidden">
      <span className="spark left-[8%] top-28" aria-hidden />
      <span className="spark right-[12%] top-40" aria-hidden />
      <span className="spark left-[18%] top-[52%]" aria-hidden />

      <div className="shell py-10 md:py-14">
        <p className="kicker">The pantry</p>
        <h1 className="display mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.5rem)]">From the Indian kitchen.</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Ghee and oils first. Then the staples a home cooks with every day.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const count = categoryCount(category.slug);
            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group relative aspect-[4/5] overflow-hidden bg-ink lift"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold-soft">{count} products</p>
                  <h2 className="mt-1 font-display text-3xl tracking-[-0.03em]">{category.name}</h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/80">{category.description}</p>
                  <p className="mt-4 text-sm">Explore →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <MarqueeStrip />

      <div className="bg-cream">
        <ProductRail products={railProducts} eyebrow="Kitchen staples" title="What people reorder." />
      </div>

      <div className="shell pb-16">
        <Link href="/shop?collection=staples" className="group relative block overflow-hidden bg-green p-8 text-cream md:p-12">
          <span className="spark right-[10%] top-8 opacity-70" aria-hidden />
          <p className="text-[11px] uppercase tracking-[0.16em] text-cream/70">Ghee and oil</p>
          <p className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.03em]">The jar and bottles people reorder</p>
          <p className="mt-3 max-w-lg text-sm text-cream/75">{staples().length} items that can repeat on a schedule.</p>
          <p className="mt-6 text-sm">Shop the collection →</p>
        </Link>
      </div>
    </div>
  );
}
