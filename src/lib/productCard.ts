import type { Product } from "@/types";

const byCategory: Record<Product["category"], [string, string, string]> = {
  ghee: ["A2 Desi", "Bilona Method", "100% Natural"],
  oils: ["Cold-Pressed", "No Chemicals", "Unrefined"],
  dairy: ["Farm Fresh", "Daily Dairy", "Clean Taste"],
  vegetables: ["Farm Fresh", "Seasonal", "Kitchen Ready"],
  fruits: ["Seasonal", "Hand Picked", "Farm Fresh"],
  "farm-essentials": ["Pantry Ready", "Everyday Use", "Farm Sourced"],
};

export function cardHighlights(product: Product): [string, string, string] {
  if (product.highlights && product.highlights.length >= 3) {
    return [product.highlights[0], product.highlights[1], product.highlights[2]];
  }
  if (product.id === "p-ghee-500") return ["A2 Gir Cow", "No Preservatives", "100% Natural"];
  if (product.id === "p-ghee-murrah") return ["Murrah Buffalo", "Bilona Method", "Glass Jar"];
  if (product.category === "oils") {
    if (product.id === "p-mustard") return ["Yellow Mustard", "Cold-Pressed", "Unrefined"];
    if (product.id === "p-groundnut") return ["Pure Groundnut", "Cold-Pressed", "Everyday Cook"];
    if (product.id === "p-sesame") return ["Sesame Seeds", "Cold-Pressed", "Unrefined"];
  }
  return byCategory[product.category];
}

export function cardBadge(product: Product): "bestseller" | "new" | null {
  if (!product.available) return null;
  if (product.badge) return product.badge;
  if (product.featured && product.rating >= 4.8) return "bestseller";
  if (product.featured) return "new";
  return null;
}

export function cardCompareAt(product: Product): number | null {
  if (product.compareAtPrice && product.compareAtPrice > product.price) return product.compareAtPrice;
  return null;
}

export function savePercent(price: number, compareAt: number) {
  if (compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
