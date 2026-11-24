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
  },
  {
    src: "/images/brand/murrah-buffalo-ghee.jpg",
    alt: "Murrah buffalo ghee jar",
    caption: "Murrah buffalo ghee",
  },
  {
    src: "/images/brand/mustard-oil-bottle.jpg",
    alt: "Cold-pressed yellow mustard oil bottle",
    caption: "Cold-pressed mustard",
  },
  {
    src: "/images/brand/sesame-oil-bottle.jpg",
    alt: "Cold-pressed sesame oil bottle",
    caption: "Sesame oil for the tadka",
  },
];

export function FarmStory() {
  const instagram = businessConfig.instagram.trim();
  const [gridRef, gridEntered] = useInView({ threshold: 0.08 });

  return (
    <section id="farm-story" className="scroll-mt-24 border-y border-line bg-cream">
      <div className="shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
        <FadeIn variant="slide-left" className="lg:col-span-5">
          <p className="kicker">From the farm</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.6rem)]">Prepared on the farm, packed for your kitchen.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
            Three Brothers Farms makes A2 bilona ghee and cold-pressed oils the traditional way — then packs them for the everyday Indian meal. No invented certificates. What you see on the jar is what we sell.
          </p>
          <ul className="mt-7 space-y-3 text-sm text-ink-soft">
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Bilona method for Gir cow and Murrah buffalo ghee</li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Cold-pressed mustard, groundnut, and sesame oils</li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Glass jars and labelled bottles for the household pantry</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/about" className="inline-flex h-11 items-center rounded-xl bg-green px-5 text-sm text-cream hover:bg-green-2">
              Read our story
            </Link>
            {instagram ? (
              <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-xl border border-ink/15 px-5 text-sm hover:bg-white">
                Instagram @threebrothersfarmindia
              </a>
            ) : null}
          </div>
        </FadeIn>

        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-2 gap-3 lg:col-span-7"
        >
          {frames.map((frame, i) => (
            <figure
              key={frame.src}
              className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-2 sm:aspect-square ${gridEntered ? "anim-scale-in" : "opacity-0"}`}
              style={gridEntered ? { animationDelay: `${i * 100}ms`, animationDuration: "0.6s" } : {}}
            >
              <Image src={frame.src} alt={frame.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 28vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-3 pb-3 pt-8 text-[11px] uppercase tracking-[0.14em] text-cream">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
