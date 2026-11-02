"use client";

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
    const timer = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(timer);
  }, [go, paused]);

  return (
    <section
      className="relative overflow-hidden bg-[#1a2a1c] text-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured farm products"
    >
      <div className="relative min-h-[62vh] sm:min-h-[68vh] lg:min-h-[80vh]">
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
              className="object-cover object-[center_40%] opacity-[0.72] sm:object-center"
            />
          </div>
        ))}

        {/* Soft wash so baked-in banner text fades and real UI leads */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#142018]/72 via-[#142018]/35 to-[#142018]/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142018]/55 via-transparent to-[#142018]/20" />

        <div className="relative z-10 flex min-h-[62vh] flex-col justify-end sm:min-h-[68vh] lg:min-h-[80vh]">
          <div className="shell pb-20 pt-28 sm:pb-24 lg:pb-28">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft">{slide.eyebrow}</p>
            <h1 className="display mt-3 max-w-xl text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.02] text-cream">
              {slide.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={slide.primary.href}
                className="inline-flex h-12 items-center justify-center rounded-full bg-green px-6 text-sm text-cream shadow-[0_12px_28px_-12px_rgba(0,0,0,0.55)] transition hover:bg-green-2"
              >
                {slide.primary.label} →
              </Link>
              <Link
                href={slide.secondary.href}
                className="inline-flex h-12 items-center justify-center rounded-full border border-cream/35 bg-cream/10 px-6 text-sm text-cream backdrop-blur-sm transition hover:border-cream/55 hover:bg-cream/18"
              >
                {slide.secondary.label}
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center rounded-full px-4 text-sm text-cream/80 underline-offset-4 transition hover:text-cream hover:underline"
              >
                Our farm story
              </Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-ink/25 text-cream/80 backdrop-blur-md transition hover:bg-ink/45 hover:text-cream sm:left-5"
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-ink/25 text-cream/80 backdrop-blur-md transition hover:bg-ink/45 hover:text-cream sm:right-5"
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center gap-2" role="tablist" aria-label="Slides">
          {slides.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-cream" : "w-2 bg-cream/35 hover:bg-cream/55"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
