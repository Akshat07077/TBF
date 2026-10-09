import { ProductGrid } from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { getCategory, productsInCategory } from "@/lib/catalog";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category?.name ?? "Category", description: category?.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = productsInCategory(category.slug);

  return (
    <div>
      <div className="relative min-h-[168px] overflow-hidden bg-ink sm:min-h-[200px]">
        <Image src={category.image} alt={category.imageAlt} fill priority className="object-cover opacity-80" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
        <div className="shell relative flex min-h-[168px] items-end py-6 text-cream sm:min-h-[200px] sm:py-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-cream/70">{items.length} products</p>
            <h1 className="display mt-2 text-[clamp(2.2rem,4vw,3.4rem)]">{category.name}</h1>
            <p className="mt-3 max-w-lg text-cream/80">{category.description}</p>
          </div>
        </div>
      </div>
      <div className="shell py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">In this category</p>
            <h2 className="display mt-2 text-3xl md:text-4xl">Choose what goes home.</h2>
          </div>
          <p className="text-sm text-muted">{items.length} {items.length === 1 ? "product" : "products"}</p>
        </div>
        <ProductGrid products={items} />
      </div>
    </div>
  );
}
