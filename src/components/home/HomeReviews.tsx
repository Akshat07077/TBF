import { productReviews } from "@/data/reviews";
import { Star } from "lucide-react";

const featured = [
  productReviews.find((r) => r.id === "r1"),
  productReviews.find((r) => r.id === "r4"),
  productReviews.find((r) => r.id === "r8"),
  productReviews.find((r) => r.id === "r9"),
].filter((r): r is NonNullable<typeof r> => Boolean(r));

export function HomeReviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-paper">
      <div className="shell py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="kicker">Customer reviews</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.4rem)]">What kitchens say after the first jar.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Verified-style notes from recent orders — aroma, packing, and how the product sits in everyday cooking.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {featured.map((review) => (
            <li key={review.id} className="rounded-2xl border border-line bg-white p-5 shadow-[0_10px_28px_-20px_rgba(28,25,21,0.3)] sm:p-6">
              <div className="flex items-center gap-1 text-gold" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? "fill-gold text-gold" : "text-line"} aria-hidden />
                ))}
              </div>
              <h3 className="mt-3 font-display text-2xl tracking-[-0.03em]">{review.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{review.text}</p>
              <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-muted">
                {review.name}
                {review.verified ? " · Verified order" : ""}
                {" · "}
                {review.date}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
