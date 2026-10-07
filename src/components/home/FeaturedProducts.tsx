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
          title="Fresh picks"
          text="A short list of what a household actually reorders."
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
