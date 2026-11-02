import type { Product } from "@/types";

export type SizeVariant = {
  id: "500ml" | "1l" | "5l";
  label: string;
  /** Multiplier against the catalog 1 L / base price */
  factor: number;
};

const liquidSizes: SizeVariant[] = [
  { id: "500ml", label: "500 ml", factor: 0.55 },
  { id: "1l", label: "1 L", factor: 1 },
  { id: "5l", label: "5 L", factor: 4.6 },
];

/** Products sold by litre / oil / ghee get bottle sizes. Others keep a single pack. */
export function productSizeVariants(product: Product): SizeVariant[] {
  const unit = product.unit.toLowerCase();
  if (
    product.category === "ghee" ||
    product.category === "oils" ||
    unit.includes("l") ||
    unit.includes("ml")
  ) {
    return liquidSizes;
  }
  return [{ id: "1l", label: product.unit, factor: 1 }];
}

export function variantPrice(basePrice: number, variant: SizeVariant) {
  return Math.round(basePrice * variant.factor);
}

export function defaultSizeVariant(product: Product): SizeVariant {
  const variants = productSizeVariants(product);
  return variants.find((item) => item.id === "1l") ?? variants[0]!;
}
