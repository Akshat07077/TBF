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
  { src: "/images/brand/gir-ghee-kitchen.jpg",    alt: "A2 Gir Cow Desi Ghee jar on a kitchen counter",   caption: "Gir cow bilona ghee — the everyday jar" },
  { src: "/images/brand/murrah-buffalo-ghee.jpg", alt: "Murrah buffalo ghee jar",                           caption: "Murrah buffalo ghee — fuller kitchen jar" },
  { src: "/images/brand/mustard-oil-bottle.jpg",  alt: "Cold-pressed yellow mustard oil",                   caption: "Cold-pressed mustard for tadka and sabzi" },
  { src: "/images/brand/groundnut-oil-bottle.jpg",alt: "Cold-pressed groundnut oil",                        caption: "Groundnut oil for everyday frying" },
  { src: "/images/brand/sesame-oil-bottle.jpg",   alt: "Cold-pressed sesame oil",                           caption: "Sesame oil for finishing the pan" },
  { src: "/images/brand/gir-ghee-new-look.jpg",   alt: "Three Brothers Farm ghee jar, newer label",         caption: "Packed and labelled for the household pantry" },
];

const making = [
  {
    title: "A2 Gir Cow Desi Ghee",
    method: "Bilona method",
    text: "Prepared from whole milk of Gir cows and hand-churned in earthen pots using the Vedic bilona method. Packed in a glass jar for roti, tadka, sweets, and the daily meal.",
    details: ["Breed: Gir cow", "Method: Bilona", "Pack: Glass jar, 1 L"],
    href: "/product/a2-gir-cow-desi-ghee",
    image: "/images/brand/gir-ghee-kitchen.jpg",
  },
  {
    title: "A2 Desi Murrah Buffalo Ghee",
    method: "Bilona method",
    text: "Prepared from whole milk of Murrah buffaloes, bilona-churned the same traditional way. A fuller jar for kitchens that prefer buffalo ghee.",
    details: ["Breed: Murrah buffalo", "Method: Bilona", "Pack: Glass jar, 1 L"],
    href: "/product/a2-desi-murrah-buffalo-ghee",
    image: "/images/brand/murrah-buffalo-ghee.jpg",
  },
  {
    title: "Cold-pressed oils",
    method: "Traditional extraction",
    text: "Yellow mustard, groundnut, and sesame oils — traditionally extracted and unrefined, with no added chemicals on the label. Made for sabzi, frying, pickles, and finishing.",
    details: ["Varieties: mustard, groundnut, sesame", "Method: Cold-pressed / traditionally extracted", "No added chemicals"],
    href: "/shop?category=oils",
    image: "/images/brand/mustard-oil-bottle.jpg",
  },
];

export default function AboutPage() {
  const instagram = businessConfig.instagram.trim();

  return (
    <div>

      {/* ── Hero: brand intro ──────────────────────────────────────── */}
      <section className="shell grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">
            About Three Brothers Farms
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[1.05] tracking-[-0.03em] text-ink">
            Three brothers.<br />
            <span className="italic text-[#6b3e2e]">One kitchen promise.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-lg">
            Three Brothers Farms is a family brand built around a simple idea: the ghee and oil on an Indian table should taste like they came from a careful kitchen — not a marketing story.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Named for three brothers who wanted everyday staples prepared the traditional way, the farm kitchen leads with A2 bilona ghee and cold-pressed oils. We only claim what sits on the packaging.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop?collection=staples" className="inline-flex h-11 items-center rounded-xl bg-[#6b5f3a] px-5 text-sm font-medium text-cream transition hover:bg-[#47291f]">
              Shop the staples
            </Link>
            {instagram ? (
              <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-xl border border-[#d6c9b0] px-5 text-sm font-medium text-ink transition hover:border-[#c18a43]">
                Follow on Instagram
              </a>
            ) : null}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#ede3d1] lg:col-span-6">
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

      {/* ── Why they started ──────────────────────────────────────── */}
      <section className="border-y border-[#e8dfc8] bg-[#faf8f4]">
        <div className="shell grid gap-8 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">Why we started</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
              For the meals already cooking at home.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-ink-soft md:col-span-8 md:pt-8">
            <p>
              Most Indian kitchens already know what they need: a jar of ghee for roti and tadka, a bottle of mustard or groundnut for the pan. The brothers built Three Brothers Farms around those staples — not a long list of invented "superfood" claims.
            </p>
            <p>
              The motivation is practical. Prepare ghee the bilona way. Press oils without adding chemicals to the label. Pack them carefully. Deliver them to the door. Then get out of the way so the household can cook.
            </p>
            <p className="text-[13px] text-muted">
              Details like farm address and lab paperwork will appear here as the family publishes them. Until then, we stick to what the jars and bottles already say.
            </p>
          </div>
        </div>
      </section>

      {/* ── Farm photography ──────────────────────────────────────── */}
      <section className="shell py-14 md:py-20">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">From the farm kitchen</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.025em] text-ink">
              What the products look like, up close.
            </h2>
          </div>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted sm:mt-0 sm:text-right">
            Real brand photography — the same images families see on Instagram and product pages.
          </p>
        </div>

        {/* Mosaic grid: 2 tall + 4 square */}
        <div className="mt-8 grid grid-cols-3 grid-rows-2 gap-3 md:gap-4" style={{ gridTemplateRows: "240px 180px" }}>
          {gallery.slice(0, 6).map((frame, i) => (
            <figure
              key={frame.src}
              className={`group relative overflow-hidden bg-[#ede3d1] ${i < 2 ? "row-span-1" : ""}`}
              style={i < 2 ? { gridRow: "1 / span 1" } : {}}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1a0e]/70 to-transparent px-3 pb-2.5 pt-8 text-[10px] uppercase tracking-[0.14em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── SOURCE & METHOD ───────────────────────────────────────── */}
      <section className="border-y border-[#e8dfc8] bg-white">
        <div className="shell py-14 md:py-20">

          {/* Section header */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">
                Source &amp; method
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                Product by product.<br />
                <span className="italic text-[#6b3e2e]">Method by method.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                Not a generic four-step diagram — the actual methods named on our ghee and oil labels. What we write here is exactly what you read on the packaging.
              </p>
            </div>
          </div>

          {/* Product entries — alternating layout */}
          <ul className="mt-12 space-y-16">
            {making.map((item, i) => (
              <li key={item.title}>
                <div className={`grid gap-8 lg:grid-cols-12 lg:gap-12 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-last" : ""}`}>

                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f5ede0] lg:col-span-5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-8 transition-transform duration-700 hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col justify-center lg:col-span-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">
                      {item.method}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">
                      {item.text}
                    </p>

                    {/* Detail pills */}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.details.map((d) => (
                        <li key={d} className="rounded-full border border-[#e8dfc8] bg-[#faf6ef] px-3 py-1 text-[12px] font-medium text-ink">
                          {d}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6b3e2e] underline-offset-2 hover:underline"
                    >
                      View product →
                    </Link>
                  </div>
                </div>

                {/* Thin divider between items */}
                {i < making.length - 1 && (
                  <div className="mt-16 border-b border-[#f0e8d8]" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── QUALITY & PAPERWORK ───────────────────────────────────── */}
      <section className="border-b border-[#e8dfc8] bg-[#faf8f4]">
        <div className="shell py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">

            {/* Left: sticky heading + image */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">
                Quality &amp; paperwork
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                What we can<br />show today.
              </h2>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-[#ede3d1]">
                <Image
                  src="/images/brand/gir-ghee-new-look.jpg"
                  alt="Three Brothers Farm ghee jar label detail"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            {/* Right: honest content */}
            <div className="space-y-8 lg:col-span-7 lg:pt-14">

              {/* What the label carries */}
              <div>
                <h3 className="font-display text-xl tracking-[-0.02em] text-ink">What the label carries</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  On the current packaging you will find method and breed language for ghee (bilona, Gir cow, Murrah buffalo) and "cold-pressed / traditionally extracted / unrefined" language for oils. The jar is the source of truth.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Method: Bilona for ghee, cold-pressed for oils",
                    "Breed: A2 Gir cow, Murrah buffalo",
                    "No added chemicals on oil labels",
                    "Glass jar packaging for ghee",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c18a43]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider */}
              <div className="border-t border-[#e8dfc8]" />

              {/* What we don't claim */}
              <div>
                <h3 className="font-display text-xl tracking-[-0.02em] text-ink">What we don't claim</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  We do not invent organic seals, FSSAI marketing badges, or lab scores that have not been published by the farm. If it isn't on the packaging, it isn't on this website.
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-[#e8dfc8]" />

              {/* Lab reports placeholder */}
              <div>
                <h3 className="font-display text-xl tracking-[-0.02em] text-ink">Lab reports &amp; certificates</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  When the family shares batch lab reports or official documents, they will be linked here as downloadable PDFs. Until then, treat the jar label as the source of truth.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center rounded-xl border border-[#d6c9b0] bg-white px-4 text-sm font-medium text-ink transition hover:border-[#c18a43]"
                  >
                    Request documentation
                  </Link>
                  {instagram ? (
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center rounded-xl border border-[#d6c9b0] bg-white px-4 text-sm font-medium text-ink transition hover:border-[#c18a43]"
                    >
                      Process posts on Instagram
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA footer ────────────────────────────────────────────── */}
      <section className="border-t border-[#e8dfc8] bg-[#47291f] text-cream">
        <div className="shell flex flex-col gap-6 py-14 sm:flex-row sm:items-end sm:justify-between md:py-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0ddb8]">Taste the kitchen</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.025em]">
              Ready for the jar and the bottles?
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-cream/70">
              Start with the five staples, or open the full shop. Subscriptions are there when you want the same basket to repeat.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop?collection=staples"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-cream px-5 text-sm font-medium text-ink transition hover:bg-white"
            >
              Shop ghee &amp; oils
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-cream/30 px-5 text-sm font-medium text-cream transition hover:bg-cream hover:text-ink"
            >
              Browse all products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
