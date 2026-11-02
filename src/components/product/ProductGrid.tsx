import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

function defaultLayout(count: number) {
  if (count === 1) return "mx-auto max-w-md grid-cols-1 gap-5";
  if (count === 2) return "mx-auto max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2";
  return "grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6";
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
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
