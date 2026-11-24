"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { useCatalogProducts } from "@/lib/catalogStore";

const signatureIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame", "p-honey"];

export function FeaturedProducts() {
  const catalog = useCatalogProducts();
  const picks = signatureIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .slice(0, 6);

  const [gridRef, gridEntered] = useInView({ threshold: 0.05 });

  return (
    <section id="staples" className="bg-paper">
      <div className="shell py-16 md:py-20">
        <FadeIn variant="fade-up">
          <SectionHeading
            eyebrow="The staples"
            title="Essentials from the farm kitchen."
            text="Ghee, cold-pressed oils, and farm honey — shown here. The full shop has more."
            href="/shop?collection=staples"
            linkLabel="Shop the full collection →"
            align="split"
          />
        </FadeIn>

        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 w-full items-stretch"
        >
          {picks.map((product, i) => (
            <div
              key={product.id}
              className={`flex min-w-0 ${gridEntered ? "anim-fade-up" : "opacity-0"}`}
              style={gridEntered ? { animationDelay: `${i * 80}ms`, animationDuration: "0.55s" } : {}}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
