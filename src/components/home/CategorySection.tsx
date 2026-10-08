import { CategoryCard } from "@/components/product/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { staples } from "@/lib/catalog";
import Link from "next/link";

export function CategorySection() {
  const ghee = categories.find((category) => category.slug === "ghee");
  const oils = categories.find((category) => category.slug === "oils");
  const dairy = categories.find((category) => category.slug === "dairy");
  const vegetables = categories.find((category) => category.slug === "vegetables");
  const stapleCount = staples().length;
  return (
    <section className="shell py-16 md:py-24">
      <SectionHeading
        eyebrow="The pantry"
        title="Shop by what you cook with."
        text="Ghee and oil first. The rest of the kitchen list sits beside them."
        href="/categories"
        linkLabel="All categories"
        align="split"
      />
      <div className="mt-10 grid gap-3 lg:grid-cols-4">
        <CategoryCard category={ghee!} tall className="lg:col-span-2 lg:row-span-2" />
        <CategoryCard category={oils!} className="lg:col-span-2" />
        <CategoryCard category={dairy!} />
        <CategoryCard category={vegetables!} />
      </div>
      <Link href="/shop?collection=staples" className="mt-3 flex items-center justify-between border border-line bg-white px-5 py-5 hover:border-ink">
        <span>
          <span className="block text-[11px] uppercase tracking-[0.16em] text-gold">Ghee and oil</span>
          <span className="mt-1 block font-display text-2xl tracking-[-0.03em]">The tins and bottles, on a schedule</span>
        </span>
        <span className="hidden text-sm text-muted sm:block">{stapleCount} products</span>
      </Link>
    </section>
  );
}
