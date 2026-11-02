"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { useCatalogProducts } from "@/lib/catalogStore";
import { useWishlist } from "@/lib/wishlistStore";

export function WishlistView() {
  const catalog = useCatalogProducts();
  const { ids, clear } = useWishlist();
  const products = ids
    .map((id) => catalog.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Saved</p>
          <h1 className="display mt-3 text-4xl md:text-5xl">Wishlist</h1>
          <p className="mt-2 text-sm text-muted">
            {products.length === 0
              ? "Tap the heart on any product to save it here."
              : `${products.length} ${products.length === 1 ? "product" : "products"} saved for later.`}
          </p>
        </div>
        {products.length > 0 ? (
          <button type="button" onClick={clear} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            Clear wishlist
          </button>
        ) : null}
      </div>

      <div className="mt-8">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
            <p className="font-display text-3xl">Nothing saved yet</p>
            <p className="mt-2 text-muted">Browse the shop and heart the staples you want to come back to.</p>
            <Button href="/shop" className="mt-6">
              Shop products
            </Button>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
