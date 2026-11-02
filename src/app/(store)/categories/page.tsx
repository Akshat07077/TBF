import { categories } from "@/data/categories";
import { categoryCount } from "@/lib/catalog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse ghee, oils, dairy, and kitchen staples by category from Three Brothers Farms.",
};

export default function CategoriesPage() {
  return (
    <div className="shell py-10 md:py-14">
      <p className="kicker">Browse</p>
      <h1 className="display mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)]">Shop by what you cook with.</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
        Start with ghee and oils, then open the rest of the pantry. Each category uses real product photography from the farm kitchen.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const count = categoryCount(category.slug);
          return (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink shadow-[0_14px_36px_-22px_rgba(28,25,21,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(28,25,21,0.5)]"
            >
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent transition group-hover:from-ink/95" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-cream sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.16em] text-gold-soft">
                  {count} {count === 1 ? "product" : "products"}
                </p>
                <h2 className="mt-1 font-display text-3xl tracking-[-0.03em] sm:text-4xl">{category.name}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/80">{category.description}</p>
                <p className="mt-4 text-sm opacity-90 transition group-hover:translate-x-1">Explore →</p>
              </div>
            </Link>
          );
        })}
      </div>

      <Link
        href="/shop?collection=staples"
        className="group mt-8 flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition hover:border-gold/40 hover:bg-cream sm:px-6"
      >
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Staples</p>
          <p className="mt-1 text-sm leading-snug text-ink sm:text-[15px]">
            Prefer a full list? Open ghee and oils in the shop.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-green px-4 py-2 text-sm text-cream transition group-hover:bg-green-2">
          Shop staples →
        </span>
      </Link>
    </div>
  );
}
