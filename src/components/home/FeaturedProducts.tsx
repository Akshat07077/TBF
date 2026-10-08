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
          title="Ghee & Oils"
          text="Everyday essentials, carefully selected for your kitchen."
          href="/shop?collection=staples"
          linkLabel="Shop the collection →"
          align="split"
        />
        <div className="mt-12">
          <ProductGrid products={picks} />
        </div>
      </div>
    </section>
  );
}
