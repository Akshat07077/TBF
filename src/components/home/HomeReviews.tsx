"use client";

import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";

/* ─── Review data ──────────────────────────────────────────────────────────── */
type Review = {
  name: string;
  location: string;
  rating: number;
  title: string;
  text: string;
  product: string;
  avatar: string; // initials fallback
};

const allReviews: Review[] = [
  {
    name: "Priya K.",
    location: "Mumbai",
    rating: 5,
    title: "The jar we keep reordering",
    text: "Clean aroma the moment you open the lid. It settles perfectly in the fridge and holds its taste through tadka and rotis every day.",
    product: "A2 Gir Cow Ghee",
    avatar: "PK",
  },
  {
    name: "Rahul M.",
    location: "Pune",
    rating: 5,
    title: "Rich colour, strong taste",
    text: "We use it for roti and dal tadka. The golden colour is a good sign — the size lasts our family of four for three weeks easily.",
    product: "A2 Gir Cow Ghee",
    avatar: "RM",
  },
  {
    name: "Sneha R.",
    location: "Bangalore",
    rating: 5,
    title: "That familiar kitchen smell",
    text: "Strong mustard note, exactly how my mother uses it for sabzi. The bottle was sealed and packed properly, arrived in perfect shape.",
    product: "Wood Pressed Mustard Oil",
    avatar: "SR",
  },
  {
    name: "Deepa L.",
    location: "Hyderabad",
    rating: 5,
    title: "Rich buffalo ghee for sweets",
    text: "Creamy texture and a full deep taste that really shows in halwa and kheer. Very different from the refined stuff we used before.",
    product: "Murrah Buffalo Ghee",
    avatar: "DL",
  },
  {
    name: "Arjun T.",
    location: "Chennai",
    rating: 5,
    title: "Clean everyday frying oil",
    text: "No strange aftertaste when frying. The bottle label is honest about the pressing method and you can taste the difference immediately.",
    product: "Cold Pressed Groundnut Oil",
    avatar: "AT",
  },
  {
    name: "Meera D.",
    location: "Delhi",
    rating: 5,
    title: "Wonderful finishing drizzle",
    text: "We drizzle it on dals and roasted vegetables. Mild, nutty and clean — nothing artificial. It has become a weekly staple now.",
    product: "Cold Pressed Sesame Oil",
    avatar: "MD",
  },
  {
    name: "Ananya S.",
    location: "Kolkata",
    rating: 4,
    title: "Solid first order",
    text: "Liked the jar and the clear label details. Delivery arrived on the morning slot we chose. Will definitely try the mustard oil next.",
    product: "A2 Gir Cow Ghee",
    avatar: "AS",
  },
  {
    name: "Vikram P.",
    location: "Ahmedabad",
    rating: 5,
    title: "Goes straight into pickles",
    text: "Perfect for homemade mango pickle. That pungent mustard bite is there in every bite. Put it on a monthly subscription already.",
    product: "Wood Pressed Mustard Oil",
    avatar: "VP",
  },
  {
    name: "Kavitha N.",
    location: "Coimbatore",
    rating: 5,
    title: "Best sesame oil I've tried",
    text: "Cold pressed with no heat treatment — you can tell from the colour and scent. Great for South Indian cooking and hair care both.",
    product: "Cold Pressed Sesame Oil",
    avatar: "KN",
  },
  {
    name: "Suresh B.",
    location: "Nagpur",
    rating: 5,
    title: "Farm-sourced difference is real",
    text: "I was skeptical but ordered once. The ghee has that grainy texture at room temperature which is a genuine A2 sign. Reordered twice.",
    product: "A2 Gir Cow Ghee",
    avatar: "SB",
  },
  {
    name: "Pooja V.",
    location: "Jaipur",
    rating: 5,
    title: "Groundnut oil for daily frying",
    text: "Light smoke point, no bitterness, and a subtle roasted aroma. My mother switched from the supermarket brand after just one use.",
    product: "Cold Pressed Groundnut Oil",
    avatar: "PV",
  },
  {
    name: "Dinesh C.",
    location: "Surat",
    rating: 4,
    title: "Arrived sealed and fresh",
    text: "Packaging was tight with no leaks. The buffalo ghee has a heavier body than cow ghee which is what we needed for Diwali sweets.",
    product: "Murrah Buffalo Ghee",
    avatar: "DC",
  },
];

/* Split into two rows for the two marquees */
const row1 = allReviews.slice(0, 6);
const row2 = allReviews.slice(6, 12);

/* ─── Star renderer ─────────────────────────────────────────────────────────── */
function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          aria-hidden
          className={i < rating ? "fill-gold text-gold" : "text-line"}
        />
      ))}
    </span>
  );
}

/* ─── Avatar / logo circle ──────────────────────────────────────────────────── */
function ReviewerAvatar({ initials }: { initials: string }) {
  return (
    <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] font-semibold uppercase tracking-wide text-gold-dark select-none">
      {initials}
    </span>
  );
}

/* ─── Single review card ────────────────────────────────────────────────────── */
function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="mx-3 w-[300px] flex-shrink-0 rounded-2xl border border-line bg-white p-5 shadow-[0_8px_24px_-16px_rgba(28,25,21,0.25)] sm:w-[320px]">
      {/* Top row: logo + stars */}
      <div className="flex items-center justify-between gap-3">
        {/* Farm logo mark */}
        <div className="flex items-center gap-2">
          <div className="relative h-7 w-7 flex-shrink-0 overflow-hidden rounded-full border border-line bg-cream">
            <Image
              src="/images/logo.svg"
              alt="Three Brothers Farm"
              fill
              className="object-contain p-1"
            />
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
            Three Brothers Farm
          </span>
        </div>
        <Stars rating={review.rating} />
      </div>

      {/* Review body */}
      <h3 className="mt-3 font-display text-[1.05rem] leading-snug tracking-[-0.02em] text-ink">
        {review.title}
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-soft line-clamp-3">
        {review.text}
      </p>

      {/* Footer: reviewer + product tag */}
      <div className="mt-4 flex items-center gap-2.5">
        <ReviewerAvatar initials={review.avatar} />
        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold text-ink">
            {review.name}
            <span className="font-normal text-muted"> · {review.location}</span>
          </p>
          <p className="truncate text-[10px] uppercase tracking-[0.14em] text-gold mt-0.5">
            {review.product}
          </p>
        </div>
        {/* Verified badge */}
        <span className="ml-auto flex-shrink-0 rounded-full bg-green/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-green">
          ✓ Verified
        </span>
      </div>
    </div>
  );
}

/* ─── Marquee row ───────────────────────────────────────────────────────────── */
function ReviewMarquee({ reviews, reverse = false }: { reviews: Review[]; reverse?: boolean }) {
  const doubled = [...reviews, ...reviews];
  return (
    <div className="overflow-hidden">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"} style={{ animationDuration: "40s" }}>
        {doubled.map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */
export function HomeReviews() {
  return (
    <section id="reviews" className="scroll-mt-24 overflow-hidden bg-paper py-16 md:py-20">
      <div className="shell mb-10">
        <FadeIn variant="fade-up" className="max-w-2xl">
          <p className="kicker">Customer reviews</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">
            What kitchens say after the first jar.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Real notes from verified orders — aroma, packing, and how the product sits in everyday cooking.
          </p>
        </FadeIn>
      </div>

      {/* Two marquees side by side — left one goes →, right one goes ← */}
      <div className="flex gap-4 overflow-hidden">
        <div className="w-1/2 min-w-0">
          <ReviewMarquee reviews={row1} />
        </div>
        <div className="w-1/2 min-w-0">
          <ReviewMarquee reviews={row2} reverse />
        </div>
      </div>
    </section>
  );
}
