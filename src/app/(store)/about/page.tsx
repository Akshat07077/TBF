import { businessConfig } from "@/lib/businessConfig";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Three Brothers Farms — a family brand for A2 bilona ghee and cold-pressed oils, made for the everyday Indian kitchen.",
};

const gallery = [
  {
    src: "/images/brand/gir-ghee-kitchen.jpg",
    alt: "A2 Gir Cow Desi Ghee jar on a kitchen counter",
    caption: "Gir cow bilona ghee — the everyday jar",
  },
  {
    src: "/images/brand/murrah-buffalo-ghee.jpg",
    alt: "Murrah buffalo ghee jar",
    caption: "Murrah buffalo ghee — fuller kitchen jar",
  },
  {
    src: "/images/brand/mustard-oil-bottle.jpg",
    alt: "Cold-pressed yellow mustard oil",
    caption: "Cold-pressed mustard for tadka and sabzi",
  },
  {
    src: "/images/brand/groundnut-oil-bottle.jpg",
    alt: "Cold-pressed groundnut oil",
    caption: "Groundnut oil for everyday frying",
  },
  {
    src: "/images/brand/sesame-oil-bottle.jpg",
    alt: "Cold-pressed sesame oil",
    caption: "Sesame oil for finishing the pan",
  },
  {
    src: "/images/brand/gir-ghee-new-look.jpg",
    alt: "Three Brothers Farm ghee jar, newer label",
    caption: "Packed and labelled for the household pantry",
  },
];

const making = [
  {
    title: "A2 Gir Cow Desi Ghee",
    method: "Bilona",
    text: "Prepared from whole milk of Gir cows and hand-churned in earthen pots using the Vedic bilona method. Packed in a glass jar for roti, tadka, sweets, and the daily meal.",
    href: "/product/a2-gir-cow-desi-ghee",
    image: "/images/brand/gir-ghee-kitchen.jpg",
  },
  {
    title: "A2 Desi Murrah Buffalo Ghee",
    method: "Bilona",
    text: "Prepared from whole milk of Murrah buffaloes, bilona-churned the same traditional way. A fuller jar for kitchens that prefer buffalo ghee.",
    href: "/product/a2-desi-murrah-buffalo-ghee",
    image: "/images/brand/murrah-buffalo-ghee.jpg",
  },
  {
    title: "Cold-pressed oils",
    method: "Traditional extraction",
    text: "Yellow mustard, groundnut, and sesame oils — traditionally extracted and unrefined, with no added chemicals on the label. Made for sabzi, frying, pickles, and finishing.",
    href: "/shop?category=oils",
    image: "/images/brand/mustard-oil-bottle.jpg",
  },
];

export default function AboutPage() {
  const instagram = businessConfig.instagram.trim();

  return (
    <div>
      {/* Intro — the brothers */}
      <section className="shell grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <div className="lg:col-span-6">
          <p className="kicker">About Three Brothers Farms</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,5.2vw,4.6rem)]">
            Three brothers.
            <br />
            <span className="italic">One kitchen promise.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Three Brothers Farms is a family brand built around a simple idea: the ghee and oil on an Indian table should taste like they came from a careful kitchen — not a marketing story.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Named for three brothers who wanted everyday staples prepared the traditional way, the farm kitchen leads with A2 bilona ghee and cold-pressed oils. We only claim what sits on the packaging — breed, method, and how the oil is extracted — and we leave the rest of the plate to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop?collection=staples" className="inline-flex h-12 items-center justify-center rounded-xl bg-green px-5 text-sm text-cream hover:bg-green-2">
              Shop the staples
            </Link>
            {instagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-ink/15 px-5 text-sm hover:bg-cream"
              >
                Follow @threebrothersfarmindia
              </a>
            ) : null}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-paper-2 lg:col-span-6">
          <Image
            src="/images/brand/gir-ghee-kitchen.jpg"
            alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 48vw"
            priority
          />
        </div>
      </section>

      {/* Why they started */}
      <section className="border-y border-line bg-cream">
        <div className="shell grid gap-8 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-4">
            <p className="kicker">Why we started</p>
            <h2 className="display mt-3 text-[clamp(2rem,3.5vw,3rem)]">For the meals already cooking at home.</h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ink-soft md:col-span-8 md:pt-8">
            <p>
              Most Indian kitchens already know what they need: a jar of ghee for roti and tadka, a bottle of mustard or groundnut for the pan. The brothers built Three Brothers Farms around those staples — not a long list of invented “superfood” claims.
            </p>
            <p>
              The motivation is practical. Prepare ghee the bilona way. Press oils without adding chemicals to the label. Pack them carefully. Deliver them to the door. Then get out of the way so the household can cook.
            </p>
            <p className="text-sm text-muted">
              Details like farm address, brother names on packaging, and lab paperwork will appear here as the family publishes them. Until then, we stick to what the jars and bottles already say.
            </p>
          </div>
        </div>
      </section>

      {/* Photographs */}
      <section className="shell py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="kicker">From the farm kitchen</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">What the products look like, up close.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Real brand photography of the jars and bottles we sell — the same images families see on Instagram and on the product pages.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {gallery.map((frame) => (
            <li key={frame.src} className="group relative aspect-square overflow-hidden rounded-2xl bg-paper-2">
              <Image src={frame.src} alt={frame.alt} fill className="object-cover transition duration-700 group-hover:scale-[1.04]" sizes="33vw" />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-3 pb-3 pt-10 text-[11px] leading-snug text-cream">
                {frame.caption}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* How each product is made */}
      <section className="border-y border-line bg-paper">
        <div className="shell py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="kicker">How each product is made</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Source and method, product by product.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Not a generic four-step diagram — the actual methods named on our ghee and oil labels.
            </p>
          </div>

          <ul className="mt-10 space-y-5">
            {making.map((item) => (
              <li
                key={item.title}
                className="grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-12"
              >
                <div className="relative aspect-[16/10] bg-[#f3ebe0] md:col-span-4 md:aspect-auto md:min-h-[220px]">
                  <Image src={item.image} alt={item.title} fill className="object-contain p-8" sizes="320px" />
                </div>
                <div className="flex flex-col justify-center px-5 py-6 sm:px-7 md:col-span-8">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold">{item.method}</p>
                  <h3 className="mt-2 font-display text-2xl tracking-[-0.03em] sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">{item.text}</p>
                  <Link href={item.href} className="mt-5 inline-flex text-sm text-green underline-offset-4 hover:underline">
                    View product →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quality documentation — honest empty state */}
      <section className="shell py-14 md:py-20">
        <div className="grid gap-8 rounded-3xl border border-line bg-cream p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Quality &amp; paperwork</p>
            <h2 className="display mt-3 text-[clamp(1.9rem,3.5vw,2.8rem)]">What we can show today.</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-ink-soft">
              On the current packaging you will find method and breed language for ghee (bilona, Gir cow, Murrah buffalo) and “cold-pressed / traditionally extracted / unrefined” language for oils. We do not invent organic seals, FSSAI marketing badges, or lab scores that are not published by the farm.
            </p>
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-white/70 px-5 py-5">
              <p className="text-sm font-medium text-ink">Lab reports &amp; certificates</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                When the family shares batch lab reports or official documents, they will be linked here as downloadable PDFs. Until then, treat the jar label as the source of truth — and ask us on WhatsApp or Contact if you need a specific document for your order.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex h-10 items-center rounded-xl border border-ink/15 bg-white px-4 text-sm hover:border-gold">
                  Request documentation
                </Link>
                {instagram ? (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center rounded-xl border border-ink/15 bg-white px-4 text-sm hover:border-gold"
                  >
                    See process posts on Instagram
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA back to products */}
      <section className="border-t border-line bg-ink text-cream">
        <div className="shell flex flex-col gap-6 py-14 sm:flex-row sm:items-end sm:justify-between md:py-16">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">Taste the kitchen</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Ready for the jar and the bottles?</h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Start with the five staples, or open the full shop. Subscriptions are there when you want the same basket to repeat.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/shop?collection=staples" className="inline-flex h-12 items-center justify-center rounded-xl bg-cream px-5 text-sm text-ink hover:bg-white">
              Shop ghee &amp; oils
            </Link>
            <Link href="/shop" className="inline-flex h-12 items-center justify-center rounded-xl border border-cream/35 px-5 text-sm text-cream hover:bg-cream hover:text-ink">
              Browse all products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
