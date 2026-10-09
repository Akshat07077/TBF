import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  if (products.length === 0) {
    return (
      <div className="border border-dashed border-line px-6 py-16 text-center">
        <p className="font-display text-3xl">Nothing matches</p>
        <p className="mt-2 text-muted">Try another word, or clear the filters.</p>
      </div>
    );
  }

  const layout =
    className ??
    (products.length === 1
      ? "mx-auto grid max-w-sm grid-cols-1 gap-5"
      : products.length === 2
        ? "mx-auto grid max-w-3xl grid-cols-2 gap-3 md:gap-5"
        : "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4");

  return (
    <div className={`items-stretch ${layout}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
