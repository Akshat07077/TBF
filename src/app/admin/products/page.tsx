"use client";

import { useAdmin } from "@/components/admin/AdminState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/format";
import { FormEvent, useMemo, useState } from "react";

export default function ProductsAdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useAdmin();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];
  const visible = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "All" || product.category === category;
        const needle = query.trim().toLowerCase();
        return matchesCategory && (!needle || product.name.toLowerCase().includes(needle));
      }),
    [products, query, category],
  );

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    addProduct({
      name: String(data.get("name")),
      category: String(data.get("category")),
      price: Number(data.get("price")),
      unit: String(data.get("unit")),
      stock: Number(data.get("stock")),
    });
    setAdding(false);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-4xl">Products</h1>
          <p className="mt-2 text-sm text-muted">Search, filter, and adjust the sample catalog. The shop still reads the demonstration list until the two are connected.</p>
        </div>
        <Button type="button" onClick={() => setAdding((open) => !open)}>{adding ? "Close" : "Add product"}</Button>
      </div>
      {adding ? (
        <form onSubmit={create} className="mt-5 grid gap-3 border border-line bg-white p-4 sm:grid-cols-5">
          <input className="field" name="name" placeholder="Name" required />
          <input className="field" name="category" placeholder="Category" required />
          <input className="field" name="price" type="number" min="1" placeholder="Price" required />
          <input className="field" name="unit" placeholder="Unit" required />
          <input className="field" name="stock" type="number" min="0" placeholder="Stock" required />
          <Button type="submit" className="sm:col-span-5">Save product</Button>
        </form>
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input className="field sm:max-w-xs" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select className="field sm:max-w-xs" value={category} onChange={(event) => setCategory(event.target.value)}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="table-wrap mt-5">
        <table className="data">
          <thead>
            <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id}>
                <td>
                  {editing === product.id ? (
                    <input className="field h-9 min-h-0" defaultValue={product.name} onBlur={(event) => { updateProduct(product.id, { name: event.target.value }); setEditing(null); }} />
                  ) : product.name}
                  <span className="block text-xs text-muted">{product.unit}</span>
                </td>
                <td>{product.category}</td>
                <td>{formatINR(product.price)}</td>
                <td>{product.stock}</td>
                <td><Badge tone={product.status === "In stock" ? "green" : product.status === "Low" ? "gold" : "clay"}>{product.status}</Badge></td>
                <td>
                  <div className="flex gap-3 text-sm">
                    <button type="button" className="underline-offset-4 hover:underline" onClick={() => setEditing(product.id)}>Edit</button>
                    {confirming === product.id ? (
                      <button type="button" className="text-clay" onClick={() => deleteProduct(product.id)}>Confirm delete</button>
                    ) : (
                      <button type="button" className="underline-offset-4 hover:underline" onClick={() => setConfirming(product.id)}>Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
