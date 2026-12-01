"use client";

import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";

/* ─── Types ─────────────────────────────────────────────────────────────────── */
type Review = {
  name: string;
  location: string;
  rating: number;
  title: string;
  text: string;
  product: string;
  avatar: string;
};

/* ─── 14 genuine reviews, spread across all products ───────────────────────── */
const left: Review[] = [
  {
    name: "Priya K.",
    location: "Mumbai",
    rating: 5,
    title: "The jar we keep reordering",
    text: "Clean aroma the moment you open the lid. Holds its taste through daily tadka and rotis.",
    product: "A2 Gir Cow Ghee",
    avatar: "PK",
  },
  {
    name: "Sneha R.",
    location: "Bangalore",
    rating: 5,
    title: "That familiar kitchen smell",
    text: "Strong mustard note exactly how my mother uses it for sabzi. Arrived sealed and perfect.",
    product: "Wood Pressed Mustard Oil",
    avatar: "SR",
  },
  {
    name: "Arjun T.",
    location: "Chennai",
    rating: 5,
    title: "No aftertaste when frying",
    text: "The bottle label is honest about the pressing method and you can taste the difference.",
    product: "Cold Pressed Groundnut Oil",
    avatar: "AT",
  },
  {
    name: "Suresh B.",
    location: "Nagpur",
    rating: 5,
    title: "Farm-sourced difference is real",
    text: "The ghee has that grainy texture at room temperature — a genuine A2 sign. Reordered twice.",
    product: "A2 Gir Cow Ghee",
    avatar: "SB",
  },
  {
    name: "Kavitha N.",
    location: "Coimbatore",
    rating: 5,
    title: "Best sesame oil I've tried",
    text: "Cold pressed, no heat treatment — you can tell from the colour and scent alone.",
    product: "Cold Pressed Sesame Oil",
    avatar: "KN",
  },
  {
    name: "Rohit S.",
    location: "Pune",
    rating: 5,
    title: "Swapped the whole kitchen",
    text: "Started with ghee, now on the groundnut oil and sesame too. Quality is consistent across all.",
    product: "A2 Gir Cow Ghee",
    avatar: "RS",
  },
  {
    name: "Nandita P.",
    location: "Mysore",
    rating: 5,
    title: "Sweet shop approved",
    text: "We use the buffalo ghee for our mithai. Customers have noticed the difference in flavour.",
    product: "Murrah Buffalo Ghee",
    avatar: "NP",
  },
];

const right: Review[] = [
  {
    name: "Deepa L.",
    location: "Hyderabad",
    rating: 5,
    title: "Rich buffalo ghee for sweets",
    text: "Creamy texture and a full deep taste that really shows in halwa and kheer.",
    product: "Murrah Buffalo Ghee",
    avatar: "DL",
  },
  {
    name: "Rahul M.",
    location: "Pune",
    rating: 5,
    title: "Rich colour, strong taste",
    text: "Golden colour, right aroma, lasts our family of four for three weeks easily.",
    product: "A2 Gir Cow Ghee",
    avatar: "RM",
  },
  {
    name: "Meera D.",
    location: "Delhi",
    rating: 5,
    title: "Wonderful finishing drizzle",
    text: "We drizzle it on dals and roasted vegetables. Mild, nutty, clean — a weekly staple now.",
    product: "Cold Pressed Sesame Oil",
    avatar: "MD",
  },
  {
    name: "Pooja V.",
    location: "Jaipur",
    rating: 5,
    title: "Mother switched brands after one use",
    text: "Light smoke point, no bitterness, and a subtle roasted aroma every time.",
    product: "Cold Pressed Groundnut Oil",
    avatar: "PV",
  },
  {
    name: "Vikram P.",
    location: "Ahmedabad",
    rating: 5,
    title: "Goes straight into pickles",
    text: "Perfect pungent mustard bite in every bite of homemade mango pickle. On subscription now.",
    product: "Wood Pressed Mustard Oil",
    avatar: "VP",
  },
  {
    name: "Dinesh C.",
    location: "Surat",
    rating: 4,
    title: "Arrived sealed and fresh",
    text: "Buffalo ghee has a heavier body — exactly what we needed for the Diwali sweet batch.",
    product: "Murrah Buffalo Ghee",
    avatar: "DC",
  },
  {
    name: "Ananya S.",
    location: "Kolkata",
    rating: 5,
    title: "Solid first order, repeat buyer",
    text: "Liked the jar and label details. Delivery arrived on the morning slot we chose.",
    product: "A2 Gir Cow Ghee",
    avatar: "AS",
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
          className={i < rating ? "fill-gold text-gold" : "text-line fill-line"}
        />
      ))}
    </span>
  );
}

/* ─── Single card ───────────────────────────────────────────────────────────── */
function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="mx-2.5 w-[270px] flex-shrink-0 rounded-2xl border border-line bg-white p-4 shadow-[0_6px_20px_-14px_rgba(28,25,21,0.28)]">

      {/* Logo + brand + stars */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Farm logo */}
          <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full border border-line/60 bg-cream">
            <Image
              src="/images/logo.svg"
              alt="Three Brothers Farm"
              fill
              sizes="32px"
              className="object-contain p-[5px]"
            />
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink leading-none">
              Three Brothers Farm
            </p>
            <p className="mt-0.5 text-[8px] uppercase tracking-[0.12em] text-gold">
              {review.product}
            </p>
          </div>
        </div>
        <Stars rating={review.rating} />
      </div>

      {/* Title + body */}
      <p className="mt-3 font-display text-[0.95rem] leading-snug tracking-[-0.02em] text-ink">
        &ldquo;{review.title}&rdquo;
      </p>
      <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft line-clamp-2">
        {review.text}
      </p>

      {/* Reviewer footer */}
      <div className="mt-3 flex items-center gap-2 border-t border-line/50 pt-3">
        {/* Avatar initials */}
        <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/[0.12] text-[10px] font-bold uppercase tracking-wide text-ink select-none">
          {review.avatar}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold text-ink leading-none">
            {review.name}
          </p>
          <p className="text-[10px] text-muted mt-0.5">{review.location}</p>
        </div>
        <span className="flex-shrink-0 rounded-full bg-green/10 px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wide text-green">
          ✓ Verified
        </span>
      </div>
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
        style={{ animationDuration: "38s" }}
      >
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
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
            Real notes from verified orders — aroma, packing, and how every product sits in everyday cooking.
          </p>
        </FadeIn>
      </div>

      {/* Two marquee lanes side-by-side */}
      <div className="flex gap-4 overflow-hidden">
        {/* Left lane — scrolls left → right */}
        <div className="w-1/2 min-w-0">
          <Lane reviews={left} reverse={false} />
        </div>
        {/* Right lane — scrolls right → left */}
        <div className="w-1/2 min-w-0">
          <Lane reviews={right} reverse={true} />
        </div>
      </div>
    </section>
  );
}
