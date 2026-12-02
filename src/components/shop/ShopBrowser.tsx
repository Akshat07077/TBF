"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { filterProducts } from "@/lib/catalog";
import { useCatalogProducts } from "@/lib/catalogStore";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const prices = [
  { id: "all",      label: "Any price" },
  { id: "under-50", label: "Under ₹50" },
  { id: "50-150",   label: "₹50 – ₹150" },
  { id: "150-400",  label: "₹150 – ₹400" },
  { id: "over-400", label: "Over ₹400" },
];

const sorts = [
  { id: "featured",   label: "Featured" },
  { id: "price-asc",  label: "Price: low → high" },
  { id: "price-desc", label: "Price: high → low" },
];

export function ShopBrowser() {
  const catalog  = useCatalogProducts();
  const params   = useSearchParams();
  const router   = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const query = {
    q:            params.get("q")            ?? "",
    category:     params.get("category")     ?? "all",
    price:        params.get("price")        ?? "all",
    availability: params.get("availability") ?? "all",
    sort:         params.get("sort")         ?? "featured",
    collection:   params.get("collection")   ?? "",
  };

  const [open,       setOpen]       = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  /* close dropdown on outside click */
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        inputRef.current && !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function update(key: string, value: string) {
    const next  = new URLSearchParams(params.toString());
    const empty = value === "" || value === "all" || (key === "sort" && value === "featured");
    if (empty) next.delete(key); else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  function pickCategory(slug: string) {
    update("category", slug);
    setOpen(false);
    inputRef.current?.blur();
  }

  const hasFilters = params.toString().length > 0;

  const products = filterProducts(
    { q: query.q, category: query.category, price: query.price,
      availability: query.availability, sort: query.sort, collection: query.collection },
    catalog,
  );

  return (
    <div>
      {/* ── Search bar ─────────────────────────────────────────────── */}
      <div className="relative">
        <div className="flex items-center gap-2">
          {/* Main search input */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              ref={inputRef}
              type="search"
              value={query.q}
              placeholder="Search products, categories…"
              aria-label="Search products"
              onChange={(e) => update("q", e.target.value)}
              onFocus={() => setOpen(true)}
              className="h-12 w-full rounded-2xl border border-[#e8dfc8] bg-white pl-10 pr-10 text-[14px] text-ink shadow-sm outline-none transition focus:border-[#c18a43] focus:ring-2 focus:ring-[#c18a43]/15 sm:text-[15px]"
            />
            {query.q && (
              <button
                type="button"
                onClick={() => { update("q", ""); inputRef.current?.focus(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Filter toggle button */}
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            aria-label="Toggle filters"
            className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border transition ${
              showFilters || hasFilters
                ? "border-[#c18a43] bg-[#c18a43]/10 text-[#c18a43]"
                : "border-[#e8dfc8] bg-white text-muted hover:border-[#c18a43]/50 hover:text-[#c18a43]"
            }`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* ── Category dropdown panel ─────────────────────────────── */}
        {open && (
          <div
            ref={panelRef}
            className="absolute left-0 top-[calc(100%+8px)] z-30 w-full max-w-lg rounded-2xl border border-[#e8dfc8] bg-white p-4 shadow-[0_12px_32px_-8px_rgba(71,41,31,0.18)]"
          >
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c18a43]">
              Browse by category
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => pickCategory("all")}
                className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition ${
                  query.category === "all"
                    ? "border-[#c18a43] bg-[#c18a43] text-white"
                    : "border-[#e8dfc8] bg-[#faf6ef] text-ink hover:border-[#c18a43]/50"
                }`}
              >
                All products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => pickCategory(cat.slug)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition ${
                    query.category === cat.slug
                      ? "border-[#c18a43] bg-[#c18a43] text-white"
                      : "border-[#e8dfc8] bg-[#faf6ef] text-ink hover:border-[#c18a43]/50"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Collapsible filter row ──────────────────────────────────── */}
      {showFilters && (
        <div className="mt-3 grid gap-3 rounded-2xl border border-[#e8dfc8] bg-white p-4 sm:grid-cols-3">
          <label className="text-sm">
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Price</span>
            <select
              className="field rounded-xl"
              value={query.price}
              onChange={(e) => update("price", e.target.value)}
            >
              {prices.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Availability</span>
            <select
              className="field rounded-xl"
              value={query.availability}
              onChange={(e) => update("availability", e.target.value)}
            >
              <option value="all">All</option>
              <option value="in">In stock</option>
              <option value="out">Out of stock</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Sort</span>
            <select
              className="field rounded-xl"
              value={query.sort}
              onChange={(e) => update("sort", e.target.value)}
            >
              {sorts.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
        </div>
      )}

      {/* ── Active filter chips ─────────────────────────────────────── */}
      {hasFilters && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {query.q && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d7b0] px-3 py-1 text-[12px] font-medium text-[#7a4a10]">
              "{query.q}"
              <button onClick={() => update("q", "")} aria-label="Remove search" className="hover:text-[#47291f]"><X size={11} /></button>
            </span>
          )}
          {query.category !== "all" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d7b0] px-3 py-1 text-[12px] font-medium text-[#7a4a10]">
              {categories.find((c) => c.slug === query.category)?.name ?? query.category}
              <button onClick={() => update("category", "all")} aria-label="Remove category" className="hover:text-[#47291f]"><X size={11} /></button>
            </span>
          )}
          {query.price !== "all" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d7b0] px-3 py-1 text-[12px] font-medium text-[#7a4a10]">
              {prices.find((p) => p.id === query.price)?.label}
              <button onClick={() => update("price", "all")} aria-label="Remove price" className="hover:text-[#47291f]"><X size={11} /></button>
            </span>
          )}
          <button
            type="button"
            onClick={() => router.push("/shop")}
            className="text-[12px] text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* ── Results count ───────────────────────────────────────────── */}
      <p className="mt-4 text-sm text-muted">
        {products.length} {products.length === 1 ? "product" : "products"}
        {query.collection === "staples" ? " · ghee and oil" : ""}
      </p>

      {/* ── Grid ─────────────────────────────────────────────────────── */}
      <div className="mt-6">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
