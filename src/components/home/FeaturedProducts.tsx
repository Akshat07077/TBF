"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCatalogProducts } from "@/lib/catalogStore";

const signatureIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame"];

export function FeaturedProducts() {
  const catalog = useCatalogProducts();
  const signature = signatureIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const extraFeatured = catalog.filter((product) => product.featured && !signatureIds.includes(product.id));
  const picks = [...signature, ...extraFeatured].slice(0, 10);

  return (
    <section className="bg-cream">
      <div className="shell py-16 md:py-24">
        <SectionHeading
          eyebrow="The staples"
          title="Our kitchen essentials."
          text="From the oils in your tadka to the staples in your everyday meals."
          href="/shop?collection=staples"
          linkLabel="Shop the collection →"
          align="split"
        />
        <div className="mt-12">
          <ProductGrid products={picks} className="grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-5" />
        </div>
      </div>
    </section>
  );
}
