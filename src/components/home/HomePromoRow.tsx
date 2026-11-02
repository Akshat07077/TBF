import { categories } from "@/data/categories";
import Image from "next/image";
import Link from "next/link";

const promos = [
  {
    href: "/shop?collection=staples",
    title: "Kitchen staples",
    text: "Ghee & oils for everyday cooking",
    image: "/images/categories/ghee.jpg",
  },
  {
    href: "/subscription",
    title: "Farm subscription",
    text: "Repeat the basket on your schedule",
    image: "/images/categories/oils.jpg",
  },
] as const;

export function HomePromoRow() {
  return (
    <section className="shell pb-2 pt-5 md:pt-7">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:gap-4">
        {promos.map((promo) => (
          <Link
            key={promo.href}
            href={promo.href}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink shadow-[0_12px_28px_-18px_rgba(28,25,21,0.4)] sm:aspect-[2/1] lg:aspect-[2.35/1]"
          >
            <Image
              src={promo.image}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 text-cream sm:p-5 lg:p-6">
              <p className="font-display text-lg leading-tight tracking-[-0.03em] sm:text-3xl lg:text-[2.1rem]">
                {promo.title}
              </p>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-cream/80 sm:text-sm">{promo.text}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 md:grid-cols-4 md:gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:border-gold/40"
          >
            <span className="relative block aspect-[5/4] overflow-hidden bg-[#efe4cf] md:aspect-[4/3]">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block px-3 py-2.5 sm:px-4 sm:py-3">
              <span className="block text-sm font-medium text-ink group-hover:text-green sm:text-base">
                {category.name}
              </span>
              <span className="mt-0.5 line-clamp-1 hidden text-xs text-muted md:block">
                {category.description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
