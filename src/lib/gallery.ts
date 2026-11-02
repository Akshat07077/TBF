import type { Product } from "@/types";

const brand = {
  girKitchen: "/images/brand/gir-ghee-kitchen.jpg",
  girNew: "/images/brand/gir-ghee-new-look.jpg",
  murrah: "/images/brand/murrah-buffalo-ghee.jpg",
  mustard: "/images/brand/mustard-oil-bottle.jpg",
  groundnut: "/images/brand/groundnut-oil-bottle.jpg",
  sesame: "/images/brand/sesame-oil-bottle.jpg",
  ghee1: "/images/brand/ghee-1.jpg",
  ghee2: "/images/brand/ghee-2.jpg",
  ghee3: "/images/brand/ghee-3.jpg",
  ghee4: "/images/brand/ghee-4.jpg",
  catGhee: "/images/categories/ghee.jpg",
  catOils: "/images/categories/oils.jpg",
  catDairy: "/images/categories/dairy.jpg",
} as const;

function unique(paths: string[]) {
  return [...new Set(paths.filter(Boolean))];
}

export function productGallery(product: Product): string[] {
  if (product.id === "p-ghee-500") {
    return unique([product.image, brand.girKitchen, brand.catGhee, brand.ghee1, brand.girNew]);
  }
  if (product.id === "p-ghee-murrah") {
    return unique([product.image, brand.murrah, brand.catGhee, brand.ghee2, brand.girKitchen]);
  }
  if (product.category === "oils") {
    return unique([
      product.image,
      brand.catOils,
      brand.mustard,
      brand.groundnut,
      brand.sesame,
    ]).slice(0, 5);
  }
  if (product.category === "dairy") {
    return unique([product.image, brand.catDairy, brand.girKitchen, brand.ghee3]).slice(0, 4);
  }
  if (product.category === "ghee") {
    return unique([product.image, brand.catGhee, brand.girKitchen, brand.ghee4]).slice(0, 4);
  }
  return unique([product.image, brand.girKitchen, brand.catOils]).slice(0, 3);
}

export function productStoryFrames(product: Product): Array<{ src: string; caption: string }> {
  if (product.category === "ghee") {
    return [
      { src: brand.catGhee, caption: "In the glass jar" },
      { src: brand.girKitchen, caption: "On the kitchen counter" },
      { src: brand.ghee1, caption: "Ready for the meal" },
      { src: brand.ghee2, caption: "Farm kitchen finish" },
    ];
  }
  if (product.category === "oils") {
    return [
      { src: brand.catOils, caption: "Cold-pressed bottle" },
      { src: brand.mustard, caption: "Mustard in the kitchen" },
      { src: brand.groundnut, caption: "Groundnut for everyday cooking" },
      { src: brand.sesame, caption: "Sesame for tadka" },
    ];
  }
  if (product.category === "dairy") {
    return [
      { src: brand.catDairy, caption: "Fresh dairy from the farm" },
      { src: brand.girKitchen, caption: "Alongside the ghee" },
      { src: brand.ghee3, caption: "For the daily table" },
      { src: brand.catGhee, caption: "Kitchen staples together" },
    ];
  }
  return [
    { src: brand.girKitchen, caption: "From the farm kitchen" },
    { src: brand.catOils, caption: "Packed for home" },
    { src: brand.catGhee, caption: "Everyday cooking" },
    { src: brand.catDairy, caption: "Pantry ready" },
  ];
}
