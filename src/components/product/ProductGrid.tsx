import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

function defaultLayout(count: number) {
  if (count === 1) return "mx-auto max-w-sm grid-cols-1 gap-4";
  if (count === 2) return "mx-auto max-w-3xl grid-cols-2 gap-2.5 md:gap-5";
  return "grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-5 xl:grid-cols-4";
}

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
    <div className={`grid w-full items-stretch ${className ?? defaultLayout(products.length)}`}>
      {products.map((product) => (
        <div key={product.id} className="flex min-w-0">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
