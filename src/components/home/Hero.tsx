"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    src: "/images/banners/oils-traditional.jpg",
    alt: "Traditional cold-pressed and wood pressed oils from Three Brothers Farms",
    href: "/categories/oils",
    label: "Shop oils",
  },
  {
    src: "/images/banners/oils-pressed.jpg",
    alt: "Cold-pressed groundnut oil and wood pressed mustard oil",
    href: "/categories/oils",
    label: "Explore oils",
  },
  {
    src: "/images/banners/ghee-tradition.jpg",
    alt: "A2 Gir Cow Desi Ghee jar from Three Brothers Farms",
    href: "/categories/ghee",
    label: "Shop ghee",
  },
] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((delta: number) => {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => go(1), 5500);
    return () => window.clearInterval(timer);
  }, [go, paused]);

  return (
    <section
      className="relative bg-ink text-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured farm products"
    >
      <div className="relative min-h-[58vh] overflow-hidden sm:min-h-[64vh] lg:min-h-[78vh]">
        {slides.map((slide, i) => (
          <Link
            key={slide.src}
            href={slide.href}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === index ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            aria-label={slide.label}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-[center_42%] sm:object-center"
            />
          </Link>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-3 sm:bottom-7">
          <button
            type="button"
            onClick={() => go(-1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 bg-ink/35 text-cream backdrop-blur-sm transition hover:bg-ink/55"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-cream" : "w-2 bg-cream/45 hover:bg-cream/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 bg-ink/35 text-cream backdrop-blur-sm transition hover:bg-ink/55"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
