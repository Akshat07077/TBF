"use client";

import type { ProductReview } from "@/data/reviews";
import { reviewsForProduct } from "@/data/reviews";
import { WriteReviewForm } from "@/components/product/WriteReviewForm";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

export function ProductReviews({
  productId,
  rating,
  reviewCount,
}: {
  productId: string;
  rating: number;
  reviewCount: number;
}) {
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    reviewsForProduct(productId),
  );
  const [liveRating, setLiveRating] = useState(rating);
  const [liveCount,  setLiveCount]  = useState(reviewCount);
  const [showForm,   setShowForm]   = useState(false);

  // Fetch live reviews from the DB (merge with static seed)
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reviews?productId=${encodeURIComponent(productId)}`)
      .then((r) => r.json())
      .then((data: { reviews?: ProductReview[] }) => {
        if (cancelled || !data.reviews) return;
        // If the DB has reviews, prefer them; otherwise keep the static seed
        if (data.reviews.length > 0) setReviews(data.reviews);
      })
      .catch(() => {/* keep static data on network error */});
    return () => { cancelled = true; };
  }, [productId]);

  const buckets = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length;
    return { stars, count, pct: reviews.length ? Math.round((count / reviews.length) * 100) : 0 };
  });

  function handleNewReview(review: ProductReview) {
    setReviews((prev) => [review, ...prev]);
    const newCount = liveCount + 1;
    setLiveCount(newCount);
    setLiveRating(
      Math.round(
        ((liveRating * liveCount + review.rating) / newCount) * 10,
      ) / 10,
    );
    setShowForm(false);
  }

  return (
    <section id="reviews" className="scroll-mt-28 border-t border-line pt-12">
      <div className="grid gap-10 lg:grid-cols-12">

        {/* ── Left column: aggregate + write CTA ── */}
        <div className="lg:col-span-4">
          <p className="kicker">Reviews</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3rem)]">What kitchens say.</h2>

          <div className="mt-6 flex items-end gap-3">
            <p className="font-display text-6xl tracking-[-0.04em]">{liveRating.toFixed(1)}</p>
            <div className="pb-2">
              <div className="flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.round(liveRating) ? "fill-gold text-gold" : "text-line"}
                  />
                ))}
              </div>
              <p className="mt-1 text-sm text-muted">{liveCount} review{liveCount !== 1 ? "s" : ""}</p>
            </div>
          </div>

          {/* Star distribution bars */}
          <ul className="mt-6 space-y-2">
            {buckets.map((b) => (
              <li key={b.stars} className="grid grid-cols-[2rem_1fr_2rem] items-center gap-2 text-sm">
                <span className="tabular-nums text-muted">{b.stars}★</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-paper-2">
                  <span
                    className="block h-full rounded-full bg-gold transition-all duration-500"
                    style={{ width: `${b.pct}%` }}
                  />
                </span>
                <span className="text-right tabular-nums text-muted">{b.count}</span>
              </li>
            ))}
          </ul>

          {/* Write a review button */}
          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              setTimeout(() => {
                document.getElementById("write-review")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 50);
            }}
            className="mt-6 inline-flex h-10 items-center rounded-full border border-line bg-white px-5 text-sm text-ink transition hover:border-green hover:text-green"
          >
            Write a review ✏️
          </button>
        </div>

        {/* ── Right column: review list ── */}
        <div className="lg:col-span-8">
          <ul className="space-y-4">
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
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        aria-hidden
                        className={i < review.rating ? "fill-gold text-gold" : "fill-line text-line"}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-2xl tracking-[-0.03em]">{review.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{review.text}</p>
              </li>
            ))}
          </ul>

          {/* Write review form — shown inline after the list */}
          <div id="write-review" className="mt-8">
            {showForm ? (
              <WriteReviewForm productId={productId} onSubmitted={handleNewReview} />
            ) : (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="w-full rounded-2xl border border-dashed border-line py-5 text-sm text-muted transition hover:border-green hover:text-green"
              >
                + Write a review for this product
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
