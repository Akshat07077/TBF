"use client";

import { CategoryCard } from "@/components/product/CategoryCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { categories } from "@/data/categories";

export function CategorySection() {
  const ghee  = categories.find((c) => c.slug === "ghee");
  const oils  = categories.find((c) => c.slug === "oils");
  const honey = categories.find((c) => c.slug === "honey");
  const [gridRef, entered] = useInView({ threshold: 0.08 });

  return (
    <section className="shell py-16 md:py-24">
      <FadeIn variant="fade-up">
        <SectionHeading
          eyebrow="The pantry"
          title="From the Indian kitchen"
          text="Ghee, cold-pressed oils, and farm honey — the essentials a home cooks with."
          href="/categories"
          linkLabel="All categories"
          align="split"
        />
      </FadeIn>
      <div
        ref={gridRef as React.RefObject<HTMLDivElement>}
        className="mt-10 grid gap-3 lg:grid-cols-3"
      >
        {[ghee, oils, honey].map((cat, i) =>
          cat ? (
            <div
              key={cat.slug}
              className={entered ? "anim-scale-in" : "opacity-0"}
              style={entered ? { animationDelay: `${i * 100}ms`, animationDuration: "0.6s" } : {}}
            >
              <CategoryCard category={cat} />
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}
