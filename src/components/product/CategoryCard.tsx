"use client";

import { useCatalogProducts } from "@/lib/catalogStore";
import { categoryCount } from "@/lib/catalog";
import type { Category } from "@/types";
import Image from "next/image";
import Link from "next/link";

export function CategoryCard({
  category,
  className = "",
  tall = false,
  compact = false,
}: {
  category: Category;
  className?: string;
  tall?: boolean;
  compact?: boolean;
}) {
  const catalog = useCatalogProducts();
  const count = categoryCount(category.slug, catalog);

  if (compact) {
    return (
      <Link
        href={`/categories/${category.slug}`}
        className={`group grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl border border-line bg-white transition hover:border-gold/45 sm:grid-cols-[8.5rem_1fr] ${className}`}
      >
        <div className="relative h-full min-h-[6.5rem] overflow-hidden">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="140px"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-3.5 sm:px-5 sm:py-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{count} products</p>
          <h3 className="mt-1 font-display text-[1.65rem] leading-none tracking-[-0.03em] group-hover:text-green">{category.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{category.description}</p>
          <p className="mt-3 text-sm">Explore →</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`group relative block overflow-hidden rounded-2xl bg-ink transition hover:-translate-y-0.5 ${className}`}
    >
      <div className={tall ? "relative h-full min-h-[200px] sm:min-h-[260px]" : "relative aspect-[3/2]"}>
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold-soft">{count} products</p>
          <h3 className="mt-1 font-display text-3xl tracking-[-0.03em] sm:text-4xl">{category.name}</h3>
          <p className="mt-1 line-clamp-2 max-w-sm text-sm leading-relaxed text-cream/80">{category.description}</p>
          <p className="mt-3 text-sm transition group-hover:translate-x-1">Explore →</p>
        </div>
      </div>
    </Link>
  );
}
