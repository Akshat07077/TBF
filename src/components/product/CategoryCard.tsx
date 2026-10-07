import { categoryCount } from "@/lib/catalog";
import type { Category } from "@/types";
import Image from "next/image";
import Link from "next/link";

export function CategoryCard({
  category,
  className = "",
  tall = false,
}: {
  category: Category;
  className?: string;
  tall?: boolean;
}) {
  const count = categoryCount(category.slug);
  return (
    <Link href={`/categories/${category.slug}`} className={`group relative block overflow-hidden bg-ink ${className}`}>
      <div className={tall ? "relative min-h-[280px] h-full sm:min-h-[420px]" : "relative aspect-[4/5] sm:aspect-[5/4]"}>
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-cream sm:p-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/70">{count} products</p>
          <h3 className="mt-1 font-display text-3xl tracking-[-0.03em]">{category.name}</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/80">{category.description}</p>
        </div>
      </div>
    </Link>
  );
}
