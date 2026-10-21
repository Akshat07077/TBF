"use client";

import { Badge } from "@/components/ui/Badge";
import { stockStatus, useCatalog } from "@/lib/catalogStore";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function InventoryPage() {
  const { products, adjustStock, setStock } = useCatalog();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      if (filter === "low" && !(product.stock > 0 && product.stock < 20)) return false;
      if (filter === "out" && product.stock > 0) return false;
      if (filter === "in" && product.stock < 20) return false;
      return !needle || product.name.toLowerCase().includes(needle);
    });
  }, [products, query, filter]);

  const stats = useMemo(
    () => ({
      skus: products.length,
      units: products.reduce((sum, p) => sum + p.stock, 0),
      low: products.filter((p) => p.stock > 0 && p.stock < 20).length,
      out: products.filter((p) => p.stock <= 0).length,
    }),
    [products],
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Catalog stock</p>
          <h1 className="display mt-2 text-4xl">Inventory</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Same products as the CMS — stock edited here updates the shop instantly. Low is under 20; zero marks it out of stock and hides buying.
          </p>
        </div>
        <Link href="/admin/products" className="inline-flex h-10 items-center bg-green px-4 text-sm text-cream hover:bg-green-2">
          Open product CMS →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Products (SKUs)", value: stats.skus },
          { label: "Total units on hand", value: stats.units },
          { label: "Low stock", value: stats.low },
          { label: "Out of stock", value: stats.out },
        ].map((stat) => (
          <div key={stat.label} className="border border-line bg-cream px-4 py-4">
            <p className="font-display text-3xl tabular-nums">{stat.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative block sm:max-w-xs sm:flex-1">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input className="field pl-9" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <select className="field sm:max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All stock levels</option>
          <option value="in">In stock (20+)</option>
          <option value="low">Low (1–19)</option>
          <option value="out">Out of stock</option>
        </select>
      </div>

      <div className="table-wrap mt-5">
        <table className="data min-w-[820px]">
          <thead>
            <tr><th>Product</th><th>Category</th><th>On hand</th><th>Status</th><th>Adjust</th><th></th></tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id}>
                <td>
                  <span className="flex min-w-[220px] items-center gap-3">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden border border-line bg-paper-2">
                      <Image src={product.image} alt="" fill className="object-contain p-1" sizes="44px" unoptimized={product.image.startsWith("data:")} />
                    </span>
                    <span>
                      <span className="block font-medium">{product.name}</span>
                      <span className="block text-xs text-muted">{product.unit}</span>
                    </span>
                  </span>
                </td>
                <td className="capitalize">{product.category.replace("-", " ")}</td>
                <td>
                  <input
                    className="field h-10 min-h-0 w-24 text-center tabular-nums"
                    type="number"
                    min="0"
                    defaultValue={product.stock}
                    key={`${product.id}-${product.stock}`}
                    onBlur={(e) => setStock(product.id, Number(e.target.value))}
                    onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
                    aria-label={`Stock for ${product.name}`}
                  />
                </td>
                <td><Badge tone={stockStatus(product.stock) === "In stock" ? "green" : stockStatus(product.stock) === "Low" ? "gold" : "clay"}>{stockStatus(product.stock)}</Badge></td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" className="h-9 border border-line bg-white px-3 hover:border-gold" onClick={() => adjustStock(product.id, -5)} aria-label={`Decrease ${product.name} by 5`}>−5</button>
                    <button type="button" className="h-9 border border-line bg-white px-3 hover:border-gold" onClick={() => adjustStock(product.id, -1)} aria-label={`Decrease ${product.name}`}>−</button>
                    <button type="button" className="h-9 border border-line bg-white px-3 hover:border-gold" onClick={() => adjustStock(product.id, 1)} aria-label={`Increase ${product.name}`}>+</button>
                    <button type="button" className="h-9 border border-line bg-white px-3 hover:border-gold" onClick={() => adjustStock(product.id, 5)} aria-label={`Increase ${product.name} by 5`}>+5</button>
                  </div>
                </td>
                <td><Link href="/admin/products" className="text-sm underline-offset-4 hover:underline">Edit in CMS</Link></td>
              </tr>
            ))}
            {visible.length === 0 ? <tr><td colSpan={6} className="py-12 text-center text-muted">No products match.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
