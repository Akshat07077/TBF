import type { Product } from "@/types";

const girGallery = [
  "/images/brand/gir-ghee-kitchen.jpg",
  "/images/brand/gir-ghee-new-look.jpg",
  "/images/brand/ghee-3.jpg",
  "/images/brand/ghee-1.jpg",
];

const murrahGallery = [
  "/images/brand/murrah-buffalo-ghee.jpg",
  "/images/brand/gir-ghee-kitchen.jpg",
  "/images/brand/ghee-2.jpg",
];

const oilGallery = [
  "/images/brand/mustard-oil-bottle.jpg",
  "/images/brand/groundnut-oil-bottle.jpg",
  "/images/brand/sesame-oil-bottle.jpg",
];

export function productGallery(product: Product): string[] {
  if (product.id === "p-ghee-500") return girGallery;
  if (product.id === "p-ghee-murrah") return murrahGallery;
  if (product.category === "oils") {
    return [product.image, ...oilGallery.filter((src) => src !== product.image)].slice(0, 3);
  }
  return [product.image];
}
