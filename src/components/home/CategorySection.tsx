import { CategoryCard } from "@/components/product/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";

export function CategorySection() {
  const ghee = categories.find((category) => category.slug === "ghee");
  const oils = categories.find((category) => category.slug === "oils");
  const pantry = categories.find((category) => category.slug === "farm-essentials");
  const dairy = categories.find((category) => category.slug === "dairy");
  return (
    <section className="shell py-16 md:py-24">
      <SectionHeading
        eyebrow="The pantry"
        title="From the Indian kitchen"
        text="Ghee, oils, and the staples a home cooks with. The rest of the list sits beside them."
        href="/categories"
        linkLabel="All categories"
        align="split"
      />
      <div className="mt-10 grid gap-3 lg:grid-cols-4">
        <CategoryCard category={ghee!} tall className="lg:col-span-2 lg:row-span-2" />
        <CategoryCard category={oils!} className="lg:col-span-2" />
        <CategoryCard category={pantry!} />
        <CategoryCard category={dairy!} />
      </div>
    </section>
  );
}
