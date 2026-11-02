import { prisma } from "@/lib/db";
import { mapProduct, mapReview } from "@/lib/mappers";
import type { CategorySlug, Product } from "@/types";
import type { ShopQuery } from "@/lib/catalog";

export async function listProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({ orderBy: [{ featured: "desc" }, { name: "asc" }] });
  return rows.map(mapProduct);
}

export async function getProductBySlug(slug: string) {
  const row = await prisma.product.findUnique({ where: { slug } });
  return row ? mapProduct(row) : null;
}

export async function getProductById(id: string) {
  const row = await prisma.product.findUnique({ where: { id } });
  return row ? mapProduct(row) : null;
}

export async function productsInCategoryDb(slug: CategorySlug) {
  const rows = await prisma.product.findMany({
    where: { categorySlug: slug },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });
  return rows.map(mapProduct);
}

export async function filterProductsDb(query: ShopQuery) {
  const rows = await listProducts();
  let list = [...rows];

  if (query.collection === "staples") {
    list = list.filter((product) => product.category === "ghee" || product.category === "oils");
  }
  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    list = list.filter(
      (product) =>
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        product.category.toLowerCase().includes(needle),
    );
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

export async function listCategories() {
  return prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function reviewsForProductDb(productId: string) {
  const rows = await prisma.review.findMany({
    where: { productId },
    orderBy: { createdAt: "desc" },
  });
  return rows.map(mapReview);
}
