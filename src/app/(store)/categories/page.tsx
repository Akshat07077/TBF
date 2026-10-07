import { CategoryCard } from "@/components/product/CategoryCard";
import { categories } from "@/data/categories";
import { staples } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Categories",
  description: "Shop vegetables, fruits, dairy, and farm essentials from Three Brothers Farms.",
};

export default function CategoriesPage() {
  return (
    <div className="shell py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Categories</p>
      <h1 className="display mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.5rem)]">Four shelves. One daily list.</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
      <Link href="/shop?collection=staples" className="mt-4 block border border-line bg-white px-6 py-6 hover:border-ink">
        <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Daily essentials</p>
        <p className="mt-2 font-display text-3xl tracking-[-0.03em]">The products people subscribe to</p>
        <p className="mt-2 text-sm text-muted">{staples().length} items that can repeat on a schedule.</p>
      </Link>
    </div>
  );
}
