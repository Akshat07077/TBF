"use client";

import { ProductRail } from "@/components/product/ProductRail";
import { useCatalogProducts } from "@/lib/catalogStore";

const railIds = ["p-ghee-500", "p-ghee-murrah", "p-mustard", "p-groundnut", "p-sesame"];

export function HomeRail() {
  const catalog = useCatalogProducts();
  const railProducts = railIds
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const products = railProducts.length > 0 ? railProducts : catalog.filter((p) => p.featured).slice(0, 5);
  return <ProductRail products={products} eyebrow="Shop the kitchen" title="A closer look at the staples." />;
}
