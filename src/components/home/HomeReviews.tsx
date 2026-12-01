"use client";

import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

/* ─── Types ─────────────────────────────────────────────────────────────────── */
type Review = {
  name: string;
  location: string;
  rating: number;
  title: string;
  text: string;
  product: string;
  initials: string;
  date: string;
  color: string; // tailwind bg class for avatar
};

/* ─── Review data ───────────────────────────────────────────────────────────── */
const row1: Review[] = [
  {
    name: "Rahul Mehta",
    location: "Pune",
    rating: 5,
    title: "Best ghee for daily tadka",
    text: "Rich golden colour, strong aroma, lasts our family of four for three weeks.",
    product: "A2 Gir Cow Ghee",
    initials: "RM",
    date: "12 Sep 2026",
    color: "bg-[#6366f1]",
  },
  {
    name: "Anita Patel",
    location: "Ahmedabad",
    rating: 5,
    title: "Pure and aromatic",
    text: "The moment I opened the jar the aroma told me it was made the old-fashioned way.",
    product: "A2 Gir Cow Ghee",
    initials: "AP",
    date: "3 Sep 2026",
    color: "bg-[#8b5cf6]",
  },
  {
    name: "Vikram Singh",
    location: "Delhi",
    rating: 5,
    title: "Solid mustard oil",
    text: "Good pungency level, works perfectly for pickles and everyday sabzi.",
    product: "Wood Pressed Mustard Oil",
    initials: "VS",
    date: "29 Aug 2026",
    color: "bg-[#0ea5e9]",
  },
  {
    name: "Meera Nair",
    location: "Kochi",
    rating: 5,
    title: "Sesame oil that actually tastes real",
    text: "Deep nutty flavour I remember from my grandmother's kitchen — finally found it.",
    product: "Cold Pressed Sesame Oil",
    initials: "MN",
    date: "25 Aug 2026",
    color: "bg-[#10b981]",
  },
  {
    name: "Suresh Iyer",
    location: "Chennai",
    rating: 5,
    title: "Groundnut oil is excellent",
    text: "Light colour, clean taste, no chemical smell — perfect for frying.",
    product: "Cold Pressed Groundnut Oil",
    initials: "SI",
    date: "20 Aug 2026",
    color: "bg-[#f59e0b]",
  },
  {
    name: "Priya Krishnan",
    location: "Bangalore",
    rating: 5,
    title: "Reordered three times already",
    text: "Grainy in winter, melts in summer — this is what real A2 ghee looks like.",
    product: "A2 Gir Cow Ghee",
    initials: "PK",
    date: "15 Aug 2026",
    color: "bg-[#ec4899]",
  },
  {
    name: "Deepa Lal",
    location: "Hyderabad",
    rating: 5,
    title: "Rich buffalo ghee for sweets",
    text: "Full deep taste that really shows in halwa — very different from refined ghee.",
    product: "Murrah Buffalo Ghee",
    initials: "DL",
    date: "18 Sep 2026",
    color: "bg-[#14b8a6]",
  },
];

const row2: Review[] = [
  {
    name: "Hardik Shah",
    location: "Surat",
    rating: 5,
    title: "Clean oils, honest labelling",
    text: "Bought mustard and groundnut both — labels say exactly what's inside.",
    product: "Wood Pressed Mustard Oil",
    initials: "HS",
    date: "22 Jul 2026",
    color: "bg-[#3b82f6]",
  },
  {
    name: "Kavya Reddy",
    location: "Hyderabad",
    rating: 5,
    title: "Gifted it to my parents",
    text: "My parents said it reminded them of homemade ghee from their childhood.",
    product: "A2 Gir Cow Ghee",
    initials: "KR",
    date: "16 Aug 2026",
    color: "bg-[#a855f7]",
  },
  {
    name: "Amit Joshi",
    location: "Jaipur",
    rating: 5,
    title: "Great value, great quality",
    text: "No additives, no weird after-taste — goes on everything in our house now.",
    product: "A2 Gir Cow Ghee",
    initials: "AJ",
    date: "11 Aug 2026",
    color: "bg-[#06b6d4]",
  },
  {
    name: "Deepika Kulkarni",
    location: "Nagpur",
    rating: 5,
    title: "Subscription worth every rupee",
    text: "Three months on, never missed a delivery and quality is identical every time.",
    product: "A2 Gir Cow Ghee",
    initials: "DK",
    date: "6 Aug 2026",
    color: "bg-[#f97316]",
  },
  {
    name: "Rajan Thomas",
    location: "Bengaluru",
    rating: 5,
    title: "Murrah buffalo ghee is rich",
    text: "Fuller body than cow ghee — you notice the bilona difference in the first spoon.",
    product: "Murrah Buffalo Ghee",
    initials: "RT",
    date: "1 Aug 2026",
    color: "bg-[#84cc16]",
  },
  {
    name: "Pooja Verma",
    location: "Jaipur",
    rating: 5,
    title: "Mother switched brands after one use",
    text: "Light smoke point, no bitterness — she will not go back to the supermarket bottle.",
    product: "Cold Pressed Groundnut Oil",
    initials: "PV",
    date: "28 Jul 2026",
    color: "bg-[#ef4444]",
  },
  {
    name: "Dinesh Chavan",
    location: "Surat",
    rating: 4,
    title: "Arrived sealed and fresh",
    text: "Tight packaging, no leaks — the buffalo ghee was perfect for our Diwali sweets.",
    product: "Murrah Buffalo Ghee",
    initials: "DC",
    date: "20 Sep 2026",
    color: "bg-[#64748b]",
  },
];

/* ─── Stars ─────────────────────────────────────────────────────────────────── */
function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          aria-hidden
          className={i < rating ? "fill-gold text-gold" : "fill-line text-line"}
        />
      ))}
    </span>
  );
}

/* ─── Card ──────────────────────────────────────────────────────────────────── */
function ReviewCard({ r }: { r: Review }) {
  return (
    <article className="mx-1.5 w-[155px] flex-shrink-0 rounded-lg border border-line bg-white p-2 shadow-[0_4px_16px_-10px_rgba(28,25,21,0.22)] sm:mx-2 sm:w-[200px] sm:rounded-xl sm:p-3">

      {/* Avatar + name + stars */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <span
          className={`${r.color} inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white select-none sm:h-7 sm:w-7 sm:text-[10px]`}
        >
          {r.initials}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <p className="truncate text-[10px] font-semibold text-ink leading-tight sm:text-[11.5px]">
              {r.name}
            </p>
            <Stars rating={r.rating} />
          </div>
          <p className="text-[9px] text-muted leading-tight sm:text-[10px]">{r.location}</p>
        </div>
      </div>

      {/* Title */}
      <p className="mt-1.5 text-[10.5px] font-semibold leading-snug text-ink sm:mt-2 sm:text-[12px]">
        {r.title}
      </p>

      {/* Body */}
      <p className="mt-0.5 text-[9.5px] leading-relaxed text-ink-soft line-clamp-1 sm:mt-1 sm:text-[11px] sm:line-clamp-2">
        {r.text}
      </p>

      {/* Product tag */}
      <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-gold sm:mt-2 sm:text-[9px]">
        {r.product}
      </p>
    </article>
  );
}

/* ─── Single marquee lane ───────────────────────────────────────────────────── */
function Lane({ reviews, reverse }: { reviews: Review[]; reverse: boolean }) {
  const doubled = [...reviews, ...reviews];
  return (
    <div className="overflow-hidden">
      <div
        className={reverse ? "marquee-track-reverse" : "marquee-track"}
        style={{ animationDuration: "42s" }}
      >
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} r={r} />
        ))}
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */
export function HomeReviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 bg-paper py-16 md:py-20"
      aria-label="Customer reviews"
    >
      {/* Heading */}
      <div className="shell mb-10">
        <FadeIn variant="fade-up" className="max-w-2xl">
          <p className="kicker">Customer reviews</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">
            What kitchens say after the first jar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Real notes from recent orders — aroma, packing, and how our products sit in everyday cooking.
          </p>
        </FadeIn>
      </div>

      {/* Row 1 — scrolls left → right */}
      <Lane reviews={row1} reverse={false} />

      {/* Row 2 — scrolls right → left */}
      <div className="mt-4">
        <Lane reviews={row2} reverse={true} />
      </div>
    </section>
  );
}
