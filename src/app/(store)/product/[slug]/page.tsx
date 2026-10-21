import { ProductPageClient } from "@/components/product/ProductPageClient";
import { products } from "@/data/products";
import { getProduct } from "@/lib/catalog";
import type { Metadata } from "next";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initialProduct = getProduct(slug);
  return <ProductPageClient slug={slug} initialProduct={initialProduct} />;
}
