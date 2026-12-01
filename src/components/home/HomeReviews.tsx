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
    text: "We use it for roti and tadka. Colour is rich and golden, the size lasts a family of four for about three weeks.",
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
    text: "The moment I opened the jar the aroma was different — you can tell it is made the old-fashioned way. Absolutely love it.",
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
    text: "Cold-pressed mustard oil with a good pungency level. Works well for pickles and everyday sabzi. Will reorder.",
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
    text: "I have tried many brands — this sesame oil has the deep nutty flavour I remember from my grandmother's kitchen.",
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
    text: "Light colour, clean taste, no chemical smell at all. Perfect for deep frying and everyday cooking without any aftertaste.",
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
    text: "The ghee quality is very consistent. Grainy texture in winter, melts beautifully in summer. This is what real A2 ghee looks like.",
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
    text: "Creamy texture and a full deep taste that really shows in halwa and kheer. Very different from the refined stuff we used before.",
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
    text: "Bought mustard and groundnut both. No artificial anything. The labels say exactly what is inside and you can taste the difference.",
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
    text: "Bought the ghee as a gift. My parents said it reminded them of homemade ghee from their childhood. That says it all.",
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
    text: "For the price point this ghee is outstanding. No additives, no weird after-taste. It goes on everything in our house now.",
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
    text: "On the monthly subscription for three months now. Never missed a delivery, ghee quality is identical every single time.",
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
    text: "Fuller body than cow ghee, great for sweets and halwa. The bilona process really shows — you notice it in the first spoon.",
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
    text: "Light smoke point, no bitterness, and a subtle roasted aroma. My mother will not go back to the supermarket bottle.",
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
    text: "Packaging was tight with no leaks. The buffalo ghee has a heavier body than cow ghee which is what we needed for Diwali sweets.",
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
    <article className="mx-2 w-[230px] flex-shrink-0 rounded-xl border border-line bg-white p-4 shadow-[0_4px_16px_-10px_rgba(28,25,21,0.22)]">

      {/* Avatar + name + stars */}
      <div className="flex items-start gap-2.5">
        {/* Coloured initials circle */}
        <span
          className={`${r.color} inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white select-none`}
        >
          {r.initials}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <p className="truncate text-[12.5px] font-semibold text-ink leading-tight">
              {r.name}
            </p>
            <Stars rating={r.rating} />
          </div>
          <p className="text-[11px] text-muted leading-tight mt-0.5">{r.location}</p>
          <p className="text-[10px] text-muted/70 mt-0.5">{r.date}</p>
        </div>
      </div>

      {/* Title */}
      <p className="mt-3 text-[13px] font-semibold leading-snug text-ink">
        {r.title}
      </p>

      {/* Body */}
      <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft line-clamp-3">
        {r.text}
      </p>

      {/* Product tag */}
      <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-gold">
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

      {/* Two marquee lanes side-by-side in one row */}
      <div className="flex gap-3 overflow-hidden">
        <div className="w-1/2 min-w-0">
          <Lane reviews={row1} reverse={false} />
        </div>
        <div className="w-1/2 min-w-0">
          <Lane reviews={row2} reverse={true} />
        </div>
      </div>
    </section>
  );
}
