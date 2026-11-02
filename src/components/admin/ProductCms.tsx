"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { formatINR } from "@/lib/format";
import { slugify, stockStatus, useCatalog } from "@/lib/catalogStore";
import type { CategorySlug, Product } from "@/types";
import {
  Copy,
  Download,
  Eye,
  ImageIcon,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

type Draft = Omit<Product, "id" | "details"> & { id?: string; detailsText: string };

const emptyDraft: Draft = {
  name: "",
  slug: "",
  category: "ghee",
  description: "",
  summary: "",
  about: "",
  detailsText: "",
  price: 0,
  compareAtPrice: undefined,
  unit: "1 L",
  stock: 50,
  badge: undefined,
  highlights: undefined,
  image: "/images/brand/gir-ghee-kitchen.jpg",
  imageAlt: "",
  rating: 4.8,
  reviews: 0,
  available: true,
  subscriptionAvailable: false,
  featured: false,
};

function toDraft(product: Product): Draft {
  return { ...product, detailsText: product.details.join("\n") };
}

function fromDraft(draft: Draft): Omit<Product, "id"> {
  const { detailsText, id: _id, ...rest } = draft;
  return {
    ...rest,
    slug: slugify(draft.slug || draft.name),
    summary: draft.summary?.trim() ? draft.summary : undefined,
    about: draft.about?.trim() ? draft.about : undefined,
    details: detailsText.split("\n").map((line) => line.trim()).filter(Boolean),
    imageAlt: draft.imageAlt.trim() || draft.name,
  };
}

function processImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      const max = 1200;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      URL.revokeObjectURL(url);
      if (!ctx) return reject(new Error("Canvas unavailable"));
      ctx.fillStyle = "#fbf6ec";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image"));
    };
    img.src = url;
  });
}

export function ProductCms() {
  const { products, addProduct, updateProduct, deleteProduct, duplicateProduct, resetCatalog, replaceCatalog, adjustStock } = useCatalog();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState("featured");
  const [editing, setEditing] = useState<Draft | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const importRef = useRef<HTMLInputElement>(null);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (availability === "live" && !product.available) return false;
      if (availability === "hidden" && product.available) return false;
      if (availability === "featured" && !product.featured) return false;
      if (!needle) return true;
      return [product.name, product.slug, product.description, product.category].join(" ").toLowerCase().includes(needle);
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, category, availability, sort]);

  const stats = useMemo(
    () => ({
      total: products.length,
      live: products.filter((p) => p.available).length,
      low: products.filter((p) => p.stock > 0 && p.stock < 20).length,
      out: products.filter((p) => p.stock <= 0).length,
    }),
    [products],
  );

  async function onUpload(file: File) {
    if (!editing) return;
    if (!file.type.startsWith("image/")) return setError("Choose an image file (JPG, PNG, WebP).");
    if (file.size > 8 * 1024 * 1024) return setError("Image is too large — keep it under 8 MB.");
    try {
      const dataUrl = await processImageFile(file);
      setEditing((current) => (current ? { ...current, image: dataUrl, imageAlt: current.imageAlt || current.name } : current));
      setError("");
      flash("Photo uploaded — Save to publish it.");
    } catch {
      setError("Could not read that image. Try another file.");
    }
  }

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function openNew() {
    setIsNew(true);
    setEditing({ ...emptyDraft });
    setError("");
  }

  function openEdit(product: Product) {
    setIsNew(false);
    setEditing(toDraft(product));
    setError("");
  }

  async function save() {
    if (!editing) return;
    if (!editing.name.trim()) return setError("Product name is required.");
    if (!editing.slug.trim() && !slugify(editing.name)) return setError("Add a valid slug.");
    if (!Number.isFinite(editing.price) || editing.price <= 0) return setError("Price must be more than ₹0.");
    if (!editing.unit.trim()) return setError("Unit is required (e.g. 1 L).");
    if (!editing.description.trim()) return setError("Short description is required.");
    if (!editing.image.trim()) return setError("Image path / URL is required.");
    const payload = fromDraft(editing);
    try {
      if (isNew) {
        await addProduct(payload);
        flash(`“${payload.name}” created and live in the shop.`);
      } else if (editing.id) {
        await updateProduct(editing.id, payload);
        flash(`“${payload.name}” updated.`);
      }
      setEditing(null);
    } catch {
      setError("Could not save to the database. Check you are signed in as admin.");
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "tbf-products.json";
    anchor.click();
    URL.revokeObjectURL(url);
    flash("Catalog exported as JSON.");
  }

  async function importJson(file: File) {
    try {
      const parsed = JSON.parse(await file.text()) as Product[];
      if (!Array.isArray(parsed) || parsed.some((p) => !p?.id || !p?.name || !p?.slug)) throw new Error("Invalid file");
      replaceCatalog(parsed);
      flash(`Imported ${parsed.length} products.`);
    } catch {
      setError("That file is not a valid product catalog JSON.");
      window.setTimeout(() => setError(""), 3000);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">CMS · Catalog</p>
          <h1 className="display mt-2 text-4xl">Products</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Create, edit and publish products. Changes save to Postgres and update Shop, Home, Search and product pages.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={exportJson}>
            <Download size={15} /> Export
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => importRef.current?.click()}>
            <Upload size={15} /> Import
          </Button>
          <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void importJson(f); e.target.value = ""; }} />
          <Button type="button" size="sm" onClick={openNew}>
            <Plus size={15} /> Add product
          </Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total products", value: stats.total },
          { label: "Live in shop", value: stats.live },
          { label: "Low stock (<20)", value: stats.low },
          { label: "Out of stock", value: stats.out },
        ].map((stat) => (
          <div key={stat.label} className="border border-line bg-cream px-4 py-4">
            <p className="font-display text-3xl tabular-nums">{stat.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 border border-line bg-white p-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted"><Search size={12} /> Search</span>
          <input className="field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, slug, description…" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Category</span>
          <select className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Status</span>
          <select className="field" value={availability} onChange={(e) => setAvailability(e.target.value)}>
            <option value="all">All products</option>
            <option value="live">Live (available)</option>
            <option value="hidden">Hidden (out of stock)</option>
            <option value="featured">Featured only</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Sort</span>
          <select className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Catalog order</option>
            <option value="name">Name A–Z</option>
            <option value="price-asc">Price low → high</option>
            <option value="price-desc">Price high → low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>{visible.length} of {products.length} products</p>
        <button type="button" className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-clay hover:underline" onClick={() => { void resetCatalog().then(() => flash("Catalog reloaded from the database.")); }}>
          <RotateCcw size={13} /> Reset to original catalog
        </button>
      </div>

      {notice ? <p className="toast-in mt-4 border border-green/30 bg-green/10 px-4 py-3 text-sm text-green" role="status">{notice}</p> : null}
      {error && !editing ? <p className="mt-4 border border-clay/30 bg-clay/10 px-4 py-3 text-sm text-clay" role="alert">{error}</p> : null}

      <div className="table-wrap mt-4">
        <table className="data min-w-[860px]">
          <thead>
            <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Live</th><th>Featured</th><th className="text-right">Actions</th></tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="flex min-w-[240px] items-center gap-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden border border-line bg-paper-2">
                      <Image src={product.image} alt="" fill className="object-contain p-1" sizes="48px" />
                    </span>
                    <span>
                      <span className="block font-medium text-ink">{product.name}</span>
                      <span className="block text-xs text-muted">/{product.slug} · {product.unit}</span>
                    </span>
                  </div>
                </td>
                <td className="capitalize">{product.category.replace("-", " ")}</td>
                <td className="tabular-nums">{formatINR(product.price)}</td>
                <td>
                  <span className="flex items-center gap-1.5">
                    <button type="button" className="grid h-7 w-7 place-items-center border border-line bg-white hover:border-gold" onClick={() => adjustStock(product.id, -1)} aria-label={`Decrease stock of ${product.name}`}>−</button>
                    <span className="min-w-8 text-center tabular-nums">{product.stock}</span>
                    <button type="button" className="grid h-7 w-7 place-items-center border border-line bg-white hover:border-gold" onClick={() => adjustStock(product.id, 1)} aria-label={`Increase stock of ${product.name}`}>+</button>
                  </span>
                  <Badge tone={stockStatus(product.stock) === "In stock" ? "green" : stockStatus(product.stock) === "Low" ? "gold" : "clay"}>{stockStatus(product.stock)}</Badge>
                </td>
                <td className="tabular-nums">★ {product.rating.toFixed(1)} <span className="text-muted">({product.reviews})</span></td>
                <td>
                  <button type="button" onClick={() => { updateProduct(product.id, { available: !product.available }); flash(product.available ? `“${product.name}” hidden from shop.` : `“${product.name}” is now live.`); }} aria-pressed={product.available}>
                    <Badge tone={product.available ? "green" : "clay"}>{product.available ? "Live" : "Hidden"}</Badge>
                  </button>
                </td>
                <td>
                  <button type="button" className={`text-sm underline-offset-4 hover:underline ${product.featured ? "text-gold" : "text-muted"}`} onClick={() => updateProduct(product.id, { featured: !product.featured })}>
                    {product.featured ? "★ Featured" : "☆ Feature"}
                  </button>
                </td>
                <td>
                  <div className="flex justify-end gap-1">
                    <Link href={`/product/${product.slug}`} className="grid h-9 w-9 place-items-center border border-line bg-white hover:border-gold" aria-label={`View ${product.name}`}><Eye size={15} /></Link>
                    <button type="button" className="grid h-9 w-9 place-items-center border border-line bg-white hover:border-gold" onClick={() => openEdit(product)} aria-label={`Edit ${product.name}`}><Pencil size={15} /></button>
                    <button type="button" className="grid h-9 w-9 place-items-center border border-line bg-white hover:border-gold" onClick={() => { duplicateProduct(product.id); flash(`“${product.name}” duplicated.`); }} aria-label={`Duplicate ${product.name}`}><Copy size={15} /></button>
                    <button type="button" className="grid h-9 w-9 place-items-center border border-line bg-white text-clay hover:border-clay" onClick={() => setConfirmDelete(product)} aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {visible.length === 0 ? (
              <tr><td colSpan={8} className="py-12 text-center text-muted">No products match. Clear filters or add a new product.</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div className="fixed inset-0 z-[70] bg-ink/45" role="dialog" aria-modal="true" aria-label={isNew ? "Add product" : "Edit product"}>
          <div className="drawer-in absolute inset-y-0 right-0 flex w-[min(620px,100vw)] flex-col bg-cream shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold">{isNew ? "New product" : "Edit product"}</p>
                <p className="font-display text-2xl tracking-[-0.02em]">{editing.name || "Untitled product"}</p>
              </div>
              <button type="button" className="grid h-10 w-10 place-items-center border border-line bg-white" onClick={() => setEditing(null)} aria-label="Close editor"><X size={17} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="relative aspect-[16/8] overflow-hidden border border-line bg-paper-2">
                {editing.image ? <Image src={editing.image} alt="" fill className="object-contain p-4" sizes="620px" unoptimized={editing.image.startsWith("data:")} /> : <span className="grid h-full place-items-center text-muted"><ImageIcon /></span>}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="inline-flex h-11 cursor-pointer items-center gap-2 bg-green px-4 text-sm text-cream transition hover:bg-green-2">
                  <Upload size={15} /> Upload photo
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onUpload(f); e.target.value = ""; }} />
                </label>
                {editing.image.startsWith("data:") ? (
                  <button type="button" className="text-sm text-clay underline-offset-4 hover:underline" onClick={() => setEditing({ ...editing, image: "/images/brand/gir-ghee-kitchen.jpg" })}>
                    Remove upload
                  </button>
                ) : null}
                <span className="text-xs leading-relaxed text-muted">JPG/PNG/WebP up to 8 MB — auto-resized &amp; saved with the product.</span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Name *</span><input className="field" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value, slug: isNew ? slugify(e.target.value) : editing.slug })} placeholder="A2 Gir Cow Desi Ghee" /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Slug *</span><input className="field" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} placeholder="a2-gir-cow-desi-ghee" /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Category *</span><select className="field" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as CategorySlug })}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Price (₹) *</span><input className="field" type="number" min="1" value={editing.price || ""} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Unit *</span><input className="field" value={editing.unit} onChange={(e) => setEditing({ ...editing, unit: e.target.value })} placeholder="1 L / 1 kg / 500 g" /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Stock (units on hand)</span><input className="field" type="number" min="0" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value), available: Number(e.target.value) <= 0 ? false : editing.available })} /><span className="mt-1 block text-xs text-muted">0 = out of stock &amp; hidden from buying. Under 20 = Low.</span></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Stock status</span><p className="flex h-12 items-center"><Badge tone={stockStatus(editing.stock) === "In stock" ? "green" : stockStatus(editing.stock) === "Low" ? "gold" : "clay"}>{stockStatus(editing.stock)}</Badge></p></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Short description (card) *</span><input className="field" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Summary (under title on PDP)</span><textarea className="field min-h-20" value={editing.summary ?? ""} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} /></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Full description / About</span><textarea className="field min-h-28" value={editing.about ?? ""} onChange={(e) => setEditing({ ...editing, about: e.target.value })} /></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Details (one per line)</span><textarea className="field min-h-24" value={editing.detailsText} onChange={(e) => setEditing({ ...editing, detailsText: e.target.value })} placeholder={"Method: Bilona\nContents: 1 L"} /></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Image path / URL *</span><input className="field" value={editing.image.startsWith("data:") ? "" : editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} placeholder={editing.image.startsWith("data:") ? "Uploaded photo (saved with product)" : "/images/brand/gir-ghee-kitchen.jpg or https://…"} /><span className="mt-1 block text-xs text-muted">Upload a photo above, or paste a path/URL. Built-ins: /images/brand/gir-ghee-kitchen.jpg · murrah-buffalo-ghee.jpg · mustard-oil-bottle.jpg · groundnut-oil-bottle.jpg · sesame-oil-bottle.jpg</span></label>
                <label className="sm:col-span-2"><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Image alt text</span><input className="field" value={editing.imageAlt} onChange={(e) => setEditing({ ...editing, imageAlt: e.target.value })} /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Rating</span><input className="field" type="number" min="0" max="5" step="0.1" value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })} /></label>
                <label><span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Review count</span><input className="field" type="number" min="0" value={editing.reviews} onChange={(e) => setEditing({ ...editing, reviews: Number(e.target.value) })} /></label>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {([
                  ["available", "Live in shop"],
                  ["subscriptionAvailable", "Subscription"],
                  ["featured", "Featured"],
                ] as const).map(([key, label]) => (
                  <button key={key} type="button" aria-pressed={Boolean(editing[key])} onClick={() => setEditing({ ...editing, [key]: !editing[key] })} className={`border px-3 py-3 text-sm ${editing[key] ? "border-green bg-green text-cream" : "border-line bg-white text-ink"}`}>
                    {editing[key] ? "✓ " : ""}{label}
                  </button>
                ))}
              </div>
              {error ? <p className="mt-4 border border-clay/30 bg-clay/10 px-4 py-3 text-sm text-clay" role="alert">{error}</p> : null}
            </div>

            <div className="flex gap-3 border-t border-line bg-white px-5 py-4">
              <Button type="button" className="flex-1" onClick={save}>{isNew ? "Create product" : "Save changes"}</Button>
              <Button type="button" variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      ) : null}

      {confirmDelete ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-ink/50 px-4" role="alertdialog" aria-modal="true" aria-label="Delete product">
          <div className="w-full max-w-md bg-cream p-6 shadow-2xl">
            <p className="text-[11px] uppercase tracking-[0.18em] text-clay">Delete product</p>
            <h2 className="display mt-2 text-3xl">Remove “{confirmDelete.name}”?</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">It will disappear from Shop, Home, Search and its product page in this browser. You can reset the catalog later to bring back the original products.</p>
            <div className="mt-6 flex gap-3">
              <button type="button" className="h-12 flex-1 bg-clay px-5 text-sm text-cream" onClick={() => { deleteProduct(confirmDelete.id); flash(`“${confirmDelete.name}” deleted.`); setConfirmDelete(null); }}>Yes, delete</button>
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setConfirmDelete(null)}>Keep it</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
