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
      <div className="relative min-h-[280px] overflow-hidden bg-ink">
        <Image src={category.image} alt={category.imageAlt} fill priority className="object-cover opacity-80" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="shell relative flex min-h-[280px] items-end py-10 text-cream">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-cream/70">{items.length} products</p>
            <h1 className="display mt-2 text-[clamp(2.8rem,6vw,5rem)]">{category.name}</h1>
            <p className="mt-3 max-w-lg text-cream/80">{category.description}</p>
          </div>
        </div>
      </div>
      <div className="shell py-12">
        <ProductGrid products={items} />
      </div>
    </div>
  );
}
