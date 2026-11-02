"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { filterProducts } from "@/lib/catalog";
import { useCatalogProducts } from "@/lib/catalogStore";
import { useRouter, useSearchParams } from "next/navigation";

const prices = [
  { id: "all", label: "Any price" },
  { id: "under-50", label: "Under ₹50" },
  { id: "50-150", label: "₹50 – ₹150" },
  { id: "150-400", label: "₹150 – ₹400" },
  { id: "over-400", label: "Over ₹400" },
];

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

export function ShopBrowser() {
  const catalog = useCatalogProducts();
  const params = useSearchParams();
  const router = useRouter();
  const query = {
    q: params.get("q") ?? "",
    category: params.get("category") ?? "all",
    price: params.get("price") ?? "all",
    availability: params.get("availability") ?? "all",
    sort: params.get("sort") ?? "featured",
    collection: params.get("collection") ?? "",
  };
  const products = filterProducts(
    {
      q: query.q,
      category: query.category,
      price: query.price,
      availability: query.availability,
      sort: query.sort,
      collection: query.collection,
    },
    catalog,
  );

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    const empty = value === "" || value === "all" || (key === "sort" && value === "featured");
    if (empty) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="text-sm xl:col-span-1">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Search</span>
          <input className="field rounded-xl" value={query.q} placeholder="Search products" onChange={(event) => update("q", event.target.value)} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Category</span>
          <select className="field rounded-xl" value={query.category} onChange={(event) => update("category", event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Price</span>
          <select className="field rounded-xl" value={query.price} onChange={(event) => update("price", event.target.value)}>
            {prices.map((price) => (
              <option key={price.id} value={price.id}>
                {price.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Availability</span>
          <select className="field rounded-xl" value={query.availability} onChange={(event) => update("availability", event.target.value)}>
            <option value="all">All</option>
            <option value="in">In stock</option>
            <option value="out">Out of stock</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Sort</span>
          <select className="field rounded-xl" value={query.sort} onChange={(event) => update("sort", event.target.value)}>
            {sorts.map((sort) => (
              <option key={sort.id} value={sort.id}>
                {sort.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-muted">
        <p>
          {products.length} {products.length === 1 ? "product" : "products"}
          {query.collection === "staples" ? " · ghee and oil" : ""}
        </p>
        {params.toString() ? (
          <button type="button" className="underline-offset-4 hover:underline" onClick={() => router.push("/shop")}>
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
