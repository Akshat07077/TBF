import type { Product as DbProduct, Review as DbReview } from "@prisma/client";
import type { ProductReview } from "@/data/reviews";
import type { CategorySlug, Product } from "@/types";

export function mapProduct(row: DbProduct): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.categorySlug as CategorySlug,
    description: row.description,
    summary: row.summary ?? undefined,
    about: row.about ?? undefined,
    details: row.details,
    price: row.price,
    compareAtPrice: row.compareAtPrice ?? undefined,
    unit: row.unit,
    stock: row.stock,
    image: row.image,
    imageAlt: row.imageAlt,
    rating: row.rating,
    reviews: row.reviewCount,
    available: row.available,
    subscriptionAvailable: row.subscriptionAvailable,
    featured: row.featured,
    badge: row.badge === "BESTSELLER" ? "bestseller" : row.badge === "NEW" ? "new" : undefined,
    highlights: row.highlights.length ? row.highlights : undefined,
  };
}

export function mapReview(row: DbReview): ProductReview {
  return {
    id: row.id,
    productId: row.productId,
    name: row.name,
    rating: row.rating,
    title: row.title,
    text: row.text,
    date: row.createdAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    verified: row.verified,
  };
}

export function stockTone(stock: number): "In stock" | "Low" | "Out" {
  if (stock <= 0) return "Out";
  if (stock < 20) return "Low";
  return "In stock";
}
