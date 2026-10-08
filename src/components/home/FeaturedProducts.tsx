import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const picks = products.filter((product) => product.featured).slice(0, 8);
  return (
    <section className="border-y border-line bg-cream">
      <div className="shell py-16 md:py-24">
        <SectionHeading
          eyebrow="This week"
        title="Ghee and oil"
        text="The tins and bottles this kitchen is built around. Pack sizes and prices are placeholders until the farm confirms them."
          href="/shop"
          linkLabel="Shop the full list"
          align="split"
        />
        <div className="mt-12">
          <ProductGrid products={picks} />
        </div>
      </div>
    </section>
  );
}
