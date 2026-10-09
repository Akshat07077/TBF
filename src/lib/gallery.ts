import type { Product } from "@/types";

const brandGhee = [
  "/images/brand/ghee-3.jpg",
  "/images/brand/ghee-1.jpg",
  "/images/brand/ghee-2.jpg",
  "/images/brand/ghee-4.jpg",
];

export function productGallery(product: Product): string[] {
  if (product.category === "ghee") return brandGhee;
  if (product.id === "p-mustard") {
    return [product.image, "/images/sesame-oil.jpg", "/images/brand/ghee-3.jpg"];
  }
  if (product.id === "p-sesame") {
    return [product.image, "/images/mustard-oil.jpg", "/images/brand/ghee-2.jpg"];
  }
  return [product.image];
}
