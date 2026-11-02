"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { productsInCategory } from "@/lib/catalog";
import { useCatalogProducts } from "@/lib/catalogStore";
import type { Category } from "@/types";
import Image from "next/image";

export function CategoryCatalog({ category }: { category: Category }) {
  const catalog = useCatalogProducts();
  const items = productsInCategory(category.slug, catalog);

  return (
    <div>
      <div className="relative min-h-[180px] overflow-hidden bg-ink sm:min-h-[220px]">
        <Image src={category.image} alt={category.imageAlt} fill priority className="object-cover opacity-85" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="shell relative flex min-h-[180px] items-end py-7 text-cream sm:min-h-[220px] sm:py-9">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-cream/70">
              {items.length} {items.length === 1 ? "product" : "products"}
            </p>
            <h1 className="display mt-2 text-[clamp(2.2rem,4vw,3.4rem)]">{category.name}</h1>
            <p className="mt-3 max-w-lg text-cream/80">{category.description}</p>
          </div>
        </div>
      </div>
      <div className="shell py-10 md:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <p className="kicker">In this category</p>
          <p className="text-sm text-muted">
            {items.length} {items.length === 1 ? "product" : "products"}
          </p>
        </div>
        <ProductGrid products={items} />
      </div>
    </div>
  );
}
