import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { CategorySlug, Product } from "@/types";

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function productsInCategory(slug: CategorySlug) {
  return products.filter((product) => product.category === slug);
}

export function categoryCount(slug: CategorySlug) {
  return productsInCategory(slug).length;
}

export function relatedProducts(product: Product, limit = 4) {
  return products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, limit);
}

export function staples() {
  return products.filter((product) => product.category === "ghee" || product.category === "oils");
}

export type ShopQuery = {
  q?: string;
  category?: string;
  price?: string;
  availability?: string;
  sort?: string;
  collection?: string;
};

export function filterProducts(query: ShopQuery) {
  let list = [...products];

  if (query.collection === "staples") {
    list = list.filter((product) => product.category === "ghee" || product.category === "oils");
  }

  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    list = list.filter((product) => {
      const categoryName = categories.find((category) => category.slug === product.category)?.name ?? "";
      return (
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        categoryName.toLowerCase().includes(needle)
      );
    });
  }

  if (query.category && query.category !== "all") {
    list = list.filter((product) => product.category === query.category);
  }

  if (query.price === "under-50") list = list.filter((product) => product.price < 50);
  if (query.price === "50-150") list = list.filter((product) => product.price >= 50 && product.price <= 150);
  if (query.price === "150-400") list = list.filter((product) => product.price > 150 && product.price <= 400);
  if (query.price === "over-400") list = list.filter((product) => product.price > 400);

  if (query.availability === "in") list = list.filter((product) => product.available);
  if (query.availability === "out") list = list.filter((product) => !product.available);

  if (query.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (query.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating);

  return list;
}
