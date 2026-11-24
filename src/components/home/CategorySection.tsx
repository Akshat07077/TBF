import { CategoryCard } from "@/components/product/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";

export function CategorySection() {
  const ghee = categories.find((category) => category.slug === "ghee");
  const oils = categories.find((category) => category.slug === "oils");
  const honey = categories.find((category) => category.slug === "honey");
  return (
    <section className="shell py-16 md:py-24">
      <SectionHeading
        eyebrow="The pantry"
        title="From the Indian kitchen"
        text="Ghee, cold-pressed oils, and farm honey — the essentials a home cooks with."
        href="/categories"
        linkLabel="All categories"
        align="split"
      />
      <div className="mt-10 grid gap-3 lg:grid-cols-3">
        <CategoryCard category={ghee!} tall className="lg:row-span-2" />
        <CategoryCard category={oils!} />
        <CategoryCard category={honey!} />
      </div>
    </section>
  );
}
