import { CategoryCard } from "@/components/product/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { staples } from "@/lib/catalog";
import Link from "next/link";

export function CategorySection() {
  const [vegetables, fruits, dairy, essentials] = categories;
  const stapleCount = staples().length;
  return (
    <section className="shell py-16 md:py-24">
      <SectionHeading
        eyebrow="The pantry"
        title="Shop by what you cook with."
        text="Four shelves, plus a daily list for the things that run out first."
        href="/categories"
        linkLabel="All categories"
        align="split"
      />
      <div className="mt-10 grid gap-3 lg:grid-cols-4">
        <CategoryCard category={vegetables} tall className="lg:col-span-2 lg:row-span-2" />
        <CategoryCard category={dairy} className="lg:col-span-2" />
        <CategoryCard category={fruits} />
        <CategoryCard category={essentials} />
      </div>
      <Link href="/shop?collection=staples" className="mt-3 flex items-center justify-between border border-line bg-white px-5 py-5 hover:border-ink">
        <span>
          <span className="block text-[11px] uppercase tracking-[0.16em] text-gold">Daily essentials</span>
          <span className="mt-1 block font-display text-2xl tracking-[-0.03em]">Milk, curd, eggs, atta — on a schedule</span>
        </span>
        <span className="hidden text-sm text-muted sm:block">{stapleCount} products</span>
      </Link>
    </section>
  );
}
