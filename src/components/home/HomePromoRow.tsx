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
    <section className="shell pb-2 pt-5">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {promos.map((promo) => (
          <Link
            key={promo.href}
            href={promo.href}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink shadow-[0_12px_28px_-18px_rgba(28,25,21,0.4)] sm:aspect-[2/1]"
          >
            <Image
              src={promo.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 text-cream sm:p-5">
              <p className="font-display text-lg leading-tight tracking-[-0.03em] sm:text-3xl">{promo.title}</p>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-cream/80 sm:text-sm">{promo.text}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="relative mt-6">
        <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group w-[6.5rem] shrink-0 text-center sm:w-28"
            >
              <span className="relative mx-auto block aspect-square overflow-hidden rounded-2xl bg-[#efe4cf] ring-1 ring-[#e5d9c4]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="112px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-sm text-ink-soft group-hover:text-green">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
