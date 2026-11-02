"use client";

import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export function ProductRail({
  products,
  eyebrow = "Kitchen staples",
  title = "What people reorder.",
}: {
  products: Product[];
  eyebrow?: string;
  title?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  function scroll(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.min(320, node.clientWidth * 0.8), behavior: "smooth" });
  }

  if (products.length === 0) return null;

  return (
    <section className="py-14 md:py-20">
      <div className="shell flex items-end justify-between gap-4">
        <div>
          <p className="kicker">{eyebrow}</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">{title}</h2>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            aria-label="Scroll products left"
            onClick={() => scroll(-1)}
            className="grid h-11 w-11 place-items-center border border-ink/15 bg-white hover:border-ink"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Scroll products right"
            onClick={() => scroll(1)}
            className="grid h-11 w-11 place-items-center border border-ink/15 bg-white hover:border-ink"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        className="mt-8 flex gap-4 overflow-x-auto px-[max(1.25rem,calc((100%-1200px)/2+1.25rem))] pb-2 scroll-smooth [scrollbar-width:none] sm:px-[max(2rem,calc((100%-1200px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div key={product.id} className="flex w-[min(88vw,340px)] shrink-0 sm:w-[320px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
