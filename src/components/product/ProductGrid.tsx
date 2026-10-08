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

  return (
    <div className={className ?? "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4"}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
