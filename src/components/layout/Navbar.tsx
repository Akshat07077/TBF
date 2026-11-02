"use client";

import { useCart } from "@/components/providers/Providers";
import { Logo } from "@/components/ui/Logo";
import { useCatalogProducts } from "@/lib/catalogStore";
import { cn } from "@/lib/format";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/subscription", label: "Subscriptions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const products = useCatalogProducts();
  const pathname = usePathname();
  const router = useRouter();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function closeOverlays() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return products.slice(0, 5);
    return products
      .filter((product) => product.name.toLowerCase().includes(needle) || product.description.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [query, products]);

  function active(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 shadow-[0_10px_30px_-24px_rgba(28,25,21,0.8)] backdrop-blur-md">
        <div className="shell flex h-[72px] items-center justify-between gap-3">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm transition-colors",
                  active(link.href) ? "text-ink after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-gold" : "text-muted hover:text-ink",
                )}
                aria-current={active(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" className="grid h-10 w-10 place-items-center" aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search size={18} />
            </button>
            <Link href="/account" className="hidden h-10 w-10 place-items-center sm:grid" aria-label="Account">
              <User size={18} />
            </Link>
            <button type="button" className="relative grid h-10 w-10 place-items-center" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={openCart}>
              <ShoppingBag size={18} />
              {count > 0 ? (
                <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-green px-1 text-[10px] text-cream">
                  {count}
                </span>
              ) : null}
            </button>
            <Link href="/shop" className="ml-1 hidden h-10 items-center rounded-full bg-green px-4 text-sm text-cream hover:bg-green-2 lg:inline-flex">
              Shop now
            </Link>
            <button type="button" className="grid h-10 w-10 place-items-center lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-paper lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="shell flex h-[72px] items-center justify-between">
            <Logo />
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center">
              <X size={18} />
            </button>
          </div>
          <nav className="shell flex flex-col gap-4 pb-10 pt-6" aria-label="Mobile">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeOverlays} className="font-display text-4xl tracking-[-0.03em]">
                {link.label}
              </Link>
            ))}
            <Link href="/account" onClick={closeOverlays} className="pt-4 text-sm text-muted">
              Account
            </Link>
            <Link href="/shop" onClick={closeOverlays} className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-green text-cream">
              Shop now
            </Link>
          </nav>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-[100] bg-ink/40" role="dialog" aria-modal="true" aria-label="Search products">
          <div className="mx-auto mt-16 w-[min(640px,calc(100%-2rem))] bg-cream p-5 shadow-xl sm:mt-24">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Search the farm shop</p>
              <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <form
              className="mt-4"
              onSubmit={(event) => {
                event.preventDefault();
                router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
                setSearchOpen(false);
              }}
            >
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ghee, mustard oil, sesame..."
                className="field"
                aria-label="Search products"
              />
            </form>
            <ul className="mt-4 divide-y divide-line">
              {results.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} onClick={closeOverlays} className="flex items-center justify-between py-3 text-sm hover:text-green">
                    <span>{product.name}</span>
                    <span className="text-muted">{product.unit}</span>
                  </Link>
                </li>
              ))}
              {results.length === 0 ? <li className="py-6 text-sm text-muted">No products match that search.</li> : null}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
