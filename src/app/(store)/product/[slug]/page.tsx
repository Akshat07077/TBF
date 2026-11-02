import { ProductPageClient } from "@/components/product/ProductPageClient";
import { getProductBySlug, listProducts } from "@/lib/catalogDb";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  try {
    const products = await listProducts();
    return products.map((product) => ({ slug: product.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initialProduct = await getProductBySlug(slug);
  return <ProductPageClient slug={slug} initialProduct={initialProduct ?? undefined} />;
}
