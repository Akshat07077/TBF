import { reviewsForProduct } from "@/data/reviews";
import { Star } from "lucide-react";

export function ProductReviews({
  productId,
  rating,
  reviewCount,
}: {
  productId: string;
  rating: number;
  reviewCount: number;
}) {
  const reviews = reviewsForProduct(productId);
  const buckets = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((review) => review.rating === stars).length;
    return { stars, count, pct: reviews.length ? Math.round((count / reviews.length) * 100) : 0 };
  });

  return (
    <section id="reviews" className="scroll-mt-28 border-t border-line pt-12">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">Reviews</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3rem)]">What kitchens say.</h2>
          <div className="mt-6 flex items-end gap-3">
            <p className="font-display text-6xl tracking-[-0.04em]">{rating.toFixed(1)}</p>
            <div className="pb-2">
              <div className="flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className={index < Math.round(rating) ? "fill-gold text-gold" : "text-line"}
                  />
                ))}
              </div>
              <p className="mt-1 text-sm text-muted">{reviewCount} reviews</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2">
            {buckets.map((bucket) => (
              <li key={bucket.stars} className="grid grid-cols-[2rem_1fr_2rem] items-center gap-2 text-sm">
                <span className="tabular-nums text-muted">{bucket.stars}★</span>
                <span className="h-1.5 overflow-hidden bg-paper-2">
                  <span className="block h-full bg-gold" style={{ width: `${bucket.pct}%` }} />
                </span>
                <span className="text-right tabular-nums text-muted">{bucket.count}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="space-y-4 lg:col-span-8">
          {reviews.map((review) => (
            <li key={review.id} className="border border-line bg-white p-5 lift sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">{review.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {review.verified ? "Verified order · " : ""}
                    {review.date}
                  </p>
                </div>
                <p className="inline-flex items-center gap-1 text-sm text-ink-soft" aria-label={`${review.rating} out of 5`}>
                  <Star size={14} className="fill-gold text-gold" aria-hidden />
                  {review.rating.toFixed(1)}
                </p>
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-[-0.03em]">{review.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{review.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
