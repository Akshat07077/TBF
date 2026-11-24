"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCatalogProducts } from "@/lib/catalogStore";

const signatureIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame", "p-honey"];

export function FeaturedProducts() {
  const catalog = useCatalogProducts();
  const picks = signatureIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .slice(0, 6);

  return (
    <section id="staples" className="bg-paper">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          eyebrow="The staples"
          title="Five essentials from the farm kitchen."
          text="Ghee and cold-pressed oils — shown once here. The full shop has the rest of the pantry."
          href="/shop?collection=staples"
          linkLabel="Shop the full collection →"
          align="split"
        />
        <div className="mt-12">
          <ProductGrid products={picks} className="grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5" />
        </div>
      </div>
    </section>
  );
}
