import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

const signatureIds = ["p-ghee-500", "p-mustard", "p-sesame", "p-atta"];

export function FeaturedProducts() {
  const picks = signatureIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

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
          <ProductGrid products={picks} className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5" />
        </div>
      </div>
    </section>
  );
}
