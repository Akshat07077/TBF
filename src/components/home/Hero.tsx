"use client";

import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    src: "/images/banners/oils-traditional.jpg",
    alt: "Traditional cold-pressed and wood pressed oils from Three Brothers Farms",
    eyebrow: "Cold-pressed oils",
    title: "Traditional oils for a healthier kitchen",
    primary: { href: "/categories/oils", label: "Shop oils" },
    secondary: { href: "/shop", label: "Browse shop" },
  },
  {
    src: "/images/banners/oils-pressed.jpg",
    alt: "Cold-pressed groundnut oil and wood pressed mustard oil",
    eyebrow: "Wood & cold pressed",
    title: "Groundnut and mustard, pressed the traditional way",
    primary: { href: "/categories/oils", label: "Explore oils" },
    secondary: { href: "/shop?collection=staples", label: "Shop staples" },
  },
  {
    src: "/images/banners/ghee-tradition.jpg",
    alt: "A2 Gir Cow Desi Ghee jar from Three Brothers Farms",
    eyebrow: "A2 Gir cow ghee",
    title: "Pure tradition. Golden goodness.",
    primary: { href: "/categories/ghee", label: "Shop ghee" },
    secondary: { href: "/subscription", label: "Subscribe" },
  },
] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index]!;

  const go = useCallback((delta: number) => {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => go(1), 2000);
    return () => window.clearInterval(timer);
  }, [go, paused]);

  return (
    <section
      className="relative bg-paper pt-3 pb-1 sm:pt-5 sm:pb-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured farm products"
    >
      <FloatingParticles />
      <div className="mx-auto w-full max-w-[1600px] px-1 sm:px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl bg-ink shadow-[0_18px_40px_-24px_rgba(28,25,21,0.55)] sm:rounded-[2rem]">
          <div className="relative aspect-[5/4] sm:aspect-[16/10] lg:aspect-[21/9]">
            {slides.map((item, i) => (
              <div
                key={item.src}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={i !== index}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover object-[72%_center] opacity-80 sm:object-center sm:opacity-[0.88]"
                />
              </div>
            ))}

            {/* Cover baked-in banner copy so our UI stays clean */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#142018]/80 via-[#142018]/45 to-[#142018]/10 sm:from-[#142018]/55 sm:via-[#142018]/20 sm:to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142018]/50 via-transparent to-[#142018]/25" />

            <div className="absolute inset-0 z-10 flex flex-col justify-end p-4 sm:justify-start sm:p-8 lg:p-10">
              <div key={index} className="anim-fade-up max-w-[17rem] sm:max-w-md" style={{ animationDuration: "0.65s" }}>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-soft sm:text-[11px] sm:tracking-[0.2em]">
                  {slide.eyebrow}
                </p>
                <h1 className="display mt-1.5 text-[clamp(1.45rem,5.5vw,3.1rem)] leading-[1.08] text-cream sm:mt-2">
                  {slide.title}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                  <Link
                    href={slide.primary.href}
                    className="inline-flex h-9 items-center justify-center rounded-full bg-green px-4 text-[13px] text-cream transition hover:bg-green-2 sm:h-11 sm:px-6 sm:text-sm"
                  >
                    {slide.primary.label} →
                  </Link>
                  <Link
                    href={slide.secondary.href}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-cream/40 bg-cream/10 px-3.5 text-[13px] text-cream backdrop-blur-sm transition hover:bg-cream/20 sm:h-11 sm:px-5 sm:text-sm"
                  >
                    {slide.secondary.label}
                  </Link>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-1.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-cream/85 text-ink shadow-sm backdrop-blur-sm transition hover:bg-cream sm:left-3 sm:h-10 sm:w-10"
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-1.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-cream/85 text-ink shadow-sm backdrop-blur-sm transition hover:bg-cream sm:right-3 sm:h-10 sm:w-10"
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-3 flex justify-center gap-2 sm:mt-4" role="tablist" aria-label="Slides">
          {slides.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-500 sm:h-2.5 ${
                i === index
                  ? "w-6 bg-ink sm:w-8"
                  : "w-2 bg-ink/25 hover:bg-ink/50 sm:w-2.5"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
