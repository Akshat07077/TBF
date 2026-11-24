"use client";

import { useInView } from "@/hooks/useInView";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const stats = [
  { raw: 12000, display: "12k+", label: "Jars of ghee packed", note: "For everyday kitchens" },
  { raw: 8000,  display: "8k+",  label: "Bottles of oil pressed", note: "Mustard, groundnut, sesame" },
  { raw: 3,     display: "3",    label: "Brothers on the farm", note: "One kitchen, shared work" },
  { raw: 100,   display: "100%", label: "Traditional methods", note: "Bilona & cold-pressed" },
] as const;

function CountUp({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const start = performance.now();
    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [started, target]);

  if (!started) return <span>0{suffix}</span>;

  // For large numbers show abbreviated form
  if (target >= 1000) {
    const k = value >= 1000 ? `${Math.floor(value / 1000)}k+` : `${value}`;
    return <span>{k}</span>;
  }
  return <span>{value}{suffix}</span>;
}

export function FarmNumbers() {
  const [sectionRef, entered] = useInView({ threshold: 0.1 });

  return (
    <section id="farm-numbers" ref={sectionRef as React.RefObject<HTMLElement>} className="scroll-mt-24 border-y border-line bg-[#e8f0e9] text-ink">
      <div className="shell grid items-stretch gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">

        <FadeIn variant="slide-left" className="relative min-h-[280px] overflow-hidden rounded-2xl bg-paper-2 lg:col-span-5 lg:min-h-full">
          <Image
            src="/images/brand/gir-ghee-kitchen.jpg"
            alt="A2 Gir cow desi ghee jar in the farm kitchen"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green/55 via-transparent to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-5 text-[11px] uppercase tracking-[0.16em] text-cream">
            Packed in the farm kitchen
          </p>
        </FadeIn>

        <div className="flex flex-col justify-center lg:col-span-7">
          <FadeIn variant="fade-up">
            <p className="kicker">Farm story in numbers</p>
            <h2 className="display mt-3 text-[clamp(2.1rem,4vw,3.4rem)] text-ink">From our kitchen to yours.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
              Small batches, steady work, and staples made the traditional way — counted in jars, bottles, and families who cook with them.
            </p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat, i) => (
              <article
                key={stat.label}
                className={`rounded-2xl border border-green/15 bg-cream/80 px-4 py-4 shadow-[0_10px_28px_-22px_rgba(28,25,21,0.35)] sm:px-5 sm:py-5 ${entered ? "anim-count-up" : "opacity-0"}`}
                style={entered ? { animationDelay: `${200 + i * 100}ms`, animationDuration: "0.65s" } : {}}
              >
                <p className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-none tracking-[-0.04em] text-green">
                  <CountUp target={stat.raw} suffix={stat.display.replace(/\d+/g, "")} started={entered} />
                </p>
                <p className="mt-2.5 text-sm font-medium text-ink sm:text-[15px]">{stat.label}</p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.note}</p>
              </article>
            ))}
          </div>

          <FadeIn variant="fade-up" delay={500} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-full bg-green px-5 text-sm text-cream transition hover:bg-green-2"
            >
              Read the farm story
            </Link>
            <Link href="/shop" className="text-sm text-ink-soft underline-offset-4 hover:text-green hover:underline">
              Shop the staples →
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
