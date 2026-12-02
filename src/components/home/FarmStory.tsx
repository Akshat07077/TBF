"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { useInView } from "@/hooks/useInView";
import { businessConfig } from "@/lib/businessConfig";
import Image from "next/image";
import Link from "next/link";

const frames = [
  {
    src: "/images/brand/gir-ghee-kitchen.jpg",
    alt: "A2 Gir Cow Desi Ghee jar on the kitchen counter",
    caption: "Gir cow bilona ghee",
    span: "tall", // occupies 2 rows on desktop
  },
  {
    src: "/images/brand/mustard-oil-bottle.jpg",
    alt: "Cold-pressed yellow mustard oil bottle",
    caption: "Cold-pressed mustard",
    span: "normal",
  },
  {
    src: "/images/brand/sesame-oil-bottle.jpg",
    alt: "Cold-pressed sesame oil bottle",
    caption: "Sesame for the tadka",
    span: "normal",
  },
];

export function FarmStory() {
  const instagram = businessConfig.instagram.trim();
  const [gridRef, gridEntered] = useInView({ threshold: 0.06 });

  return (
    <section id="farm-story" className="scroll-mt-24 border-y border-[#e8dfc8] bg-[#faf8f4]">
      <div className="shell py-16 md:py-24">

        {/* ── Top row: label + headline side by side ─────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <FadeIn variant="slide-left" className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">
              From the farm
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.03em] text-ink">
              Prepared on the farm.<br />
              <span className="italic text-[#6b3e2e]">Packed for your kitchen.</span>
            </h2>
          </FadeIn>
          <FadeIn variant="fade-up" delay={80} className="lg:col-span-7 lg:pb-1">
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
              Three Brothers Farms makes A2 bilona ghee and cold-pressed oils the traditional way — then packs them for the everyday Indian meal. No invented certificates. What you see on the jar is what we sell.
            </p>
          </FadeIn>
        </div>

        {/* ── Main content: asymmetric image grid + text ──────────── */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">

          {/* Image mosaic */}
          <div
            ref={gridRef as React.RefObject<HTMLDivElement>}
            className="grid grid-cols-2 grid-rows-2 gap-3 lg:col-span-7"
            style={{ gridTemplateRows: "minmax(0,1.4fr) minmax(0,1fr)" }}
          >
            {/* Large left image — spans 2 rows */}
            <figure
              className={`relative col-span-1 row-span-2 overflow-hidden bg-[#ede3d1] ${gridEntered ? "anim-scale-in" : "opacity-0"}`}
              style={gridEntered ? { animationDelay: "0ms", animationDuration: "0.65s" } : {}}
            >
              <Image
                src="/images/brand/gir-ghee-kitchen.jpg"
                alt="A2 Gir Cow Desi Ghee jar on the kitchen counter"
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1a0e]/75 to-transparent px-3 pb-3 pt-10 text-[10px] uppercase tracking-[0.16em] text-cream">
                Gir cow bilona ghee
              </figcaption>
            </figure>

            {/* Top-right */}
            <figure
              className={`relative overflow-hidden bg-[#ede3d1] ${gridEntered ? "anim-scale-in" : "opacity-0"}`}
              style={gridEntered ? { animationDelay: "120ms", animationDuration: "0.65s" } : {}}
            >
              <Image
                src="/images/brand/mustard-oil-bottle.jpg"
                alt="Cold-pressed yellow mustard oil bottle"
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1a0e]/70 to-transparent px-3 pb-2 pt-8 text-[10px] uppercase tracking-[0.16em] text-cream">
                Cold-pressed mustard
              </figcaption>
            </figure>

            {/* Bottom-right */}
            <figure
              className={`relative overflow-hidden bg-[#ede3d1] ${gridEntered ? "anim-scale-in" : "opacity-0"}`}
              style={gridEntered ? { animationDelay: "220ms", animationDuration: "0.65s" } : {}}
            >
              <Image
                src="/images/brand/sesame-oil-bottle.jpg"
                alt="Cold-pressed sesame oil bottle"
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1a0e]/70 to-transparent px-3 pb-2 pt-8 text-[10px] uppercase tracking-[0.16em] text-cream">
                Sesame for the tadka
              </figcaption>
            </figure>
          </div>

          {/* Right: editorial text column */}
          <FadeIn variant="slide-right" delay={100} className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              {/* Three method facts — left-border style */}
              <ul className="space-y-5">
                {[
                  {
                    label: "Bilona method",
                    text: "Hand-churned A2 Gir cow and Murrah buffalo ghee from whole milk using earthen pots.",
                  },
                  {
                    label: "Cold-pressed oils",
                    text: "Mustard, groundnut, and sesame — traditionally extracted, unrefined, no added chemicals.",
                  },
                  {
                    label: "Glass jar & labelled bottles",
                    text: "Packed for the household pantry. The label carries breed, method, and nothing invented.",
                  },
                ].map((item) => (
                  <li key={item.label} className="border-l-2 border-[#c18a43]/40 pl-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c18a43]">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pull quote */}
            <blockquote className="border-t border-[#e8dfc8] pt-6">
              <p className="font-display text-xl italic leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                "What you see on the jar is what we sell."
              </p>
              <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-muted">
                Three Brothers Farms
              </p>
            </blockquote>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex h-11 items-center rounded-xl bg-[#6b5f3a] px-5 text-sm font-medium text-cream transition hover:bg-[#47291f]"
              >
                Read our story
              </Link>
              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-xl border border-[#d6c9b0] px-5 text-sm font-medium text-ink transition hover:border-[#c18a43]"
                >
                  @threebrothersfarmindia
                </a>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
