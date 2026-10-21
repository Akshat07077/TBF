import { categories } from "@/data/categories";
import { products as seedProducts } from "@/data/products";
import type { CategorySlug, Product } from "@/types";

export function getProduct(slug: string, list: Product[] = seedProducts) {
  return list.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function productsInCategory(slug: CategorySlug, list: Product[] = seedProducts) {
  return list.filter((product) => product.category === slug);
}

export function categoryCount(slug: CategorySlug, list: Product[] = seedProducts) {
  return productsInCategory(slug, list).length;
}

export function relatedProducts(product: Product, limit = 4, list: Product[] = seedProducts) {
  return list.filter((item) => item.category === product.category && item.id !== product.id).slice(0, limit);
}

export function staples(list: Product[] = seedProducts) {
  return list.filter((product) => product.category === "ghee" || product.category === "oils");
}

export type ShopQuery = {
  q?: string;
  category?: string;
  price?: string;
  availability?: string;
  sort?: string;
  collection?: string;
};

export function filterProducts(query: ShopQuery, list: Product[] = seedProducts) {
  let result = [...list];

  if (query.collection === "staples") {
    result = result.filter((product) => product.category === "ghee" || product.category === "oils");
  }

  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    result = result.filter((product) => {
      const categoryName = categories.find((category) => category.slug === product.category)?.name ?? "";
      return (
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        categoryName.toLowerCase().includes(needle)
      );
    });
  }

  if (query.category && query.category !== "all") {
    result = result.filter((product) => product.category === query.category);
  }

  if (query.price === "under-50") result = result.filter((product) => product.price < 50);
  if (query.price === "50-150") result = result.filter((product) => product.price >= 50 && product.price <= 150);
  if (query.price === "150-400") result = result.filter((product) => product.price > 150 && product.price <= 400);
  if (query.price === "over-400") result = result.filter((product) => product.price > 400);

  if (query.availability === "in") result = result.filter((product) => product.available);
  if (query.availability === "out") result = result.filter((product) => !product.available);

  if (query.sort === "price-asc") result.sort((a, b) => a.price - b.price);
  else if (query.sort === "price-desc") result.sort((a, b) => b.price - a.price);
  else result.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating);

  return result;
}
