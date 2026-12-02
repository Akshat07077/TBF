"use client";

import type { ProductReview } from "@/data/reviews";
import { reviewsForProduct } from "@/data/reviews";
import { WriteReviewForm } from "@/components/product/WriteReviewForm";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

/* ── Filled / empty star row ─────────────────────────────────────────────────── */
function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden
          className={i < rating ? "fill-[#c18a43] text-[#c18a43]" : "fill-[#e8dfc8] text-[#e8dfc8]"}
        />
      ))}
    </span>
  );
}

/* ── Single review card ──────────────────────────────────────────────────────── */
function ReviewCard({ review }: { review: ProductReview }) {
  return (
    <article className="border-b border-[#f0e8d8] py-6 last:border-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[14px] font-semibold text-ink">{review.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <StarRow rating={review.rating} size={12} />
            {review.verified && (
              <span className="rounded-full bg-green/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-green">
                ✓ Verified purchase
              </span>
            )}
          </div>
        </div>
        <p className="text-[12px] tabular-nums text-muted">{review.date}</p>
      </div>
      <h3 className="mt-3 font-display text-[1.15rem] leading-snug tracking-[-0.02em] text-ink">
        {review.title}
      </h3>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{review.text}</p>
    </article>
  );
}

/* ── Main component ──────────────────────────────────────────────────────────── */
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
  const [liveCount, setLiveCount] = useState(reviewCount);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reviews?productId=${encodeURIComponent(productId)}`)
      .then((r) => r.json())
      .then((data: { reviews?: ProductReview[] }) => {
        if (cancelled || !data.reviews?.length) return;
        setReviews(data.reviews);
      })
      .catch(() => {});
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
      Math.round(((liveRating * liveCount + review.rating) / newCount) * 10) / 10,
    );
    setShowForm(false);
  }

  return (
    <section id="reviews" className="scroll-mt-20">

      {/* Section header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">
            Customer reviews
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.8rem,3.5vw,2.6rem)] tracking-[-0.025em] text-ink">
            What kitchens say.
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm(true);
            setTimeout(() => {
              document.getElementById("write-review")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 50);
          }}
          className="inline-flex h-10 items-center rounded-xl border border-[#c18a43]/40 px-4 text-[13px] font-medium text-[#6b3e2e] transition hover:bg-[#faf6ef]"
        >
          Write a review
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">

        {/* ── Left: aggregate summary ───────────────────────────────── */}
        <div>
          {/* Large score */}
          <div className="flex items-end gap-4">
            <span className="font-display text-[4.5rem] leading-none tracking-[-0.04em] text-ink">
              {liveRating.toFixed(1)}
            </span>
            <div className="pb-2">
              <StarRow rating={Math.round(liveRating)} size={18} />
              <p className="mt-1.5 text-[13px] text-muted">
                Based on {liveCount.toLocaleString("en-IN")} review{liveCount !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Distribution bars */}
          <ul className="mt-6 space-y-2.5">
            {buckets.map((b) => (
              <li key={b.stars} className="flex items-center gap-3 text-[13px]">
                <span className="w-4 tabular-nums text-right text-muted">{b.stars}</span>
                <Star size={11} className="fill-[#c18a43] text-[#c18a43] flex-shrink-0" aria-hidden />
                <div className="flex-1 overflow-hidden rounded-full bg-[#eee5d6]" style={{ height: "6px" }}>
                  <div
                    className="h-full rounded-full bg-[#c18a43] transition-all duration-500"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
                <span className="w-6 tabular-nums text-right text-muted">{b.count}</span>
              </li>
            ))}
          </ul>

          {/* Verified note */}
          <p className="mt-5 text-[12px] leading-relaxed text-muted">
            Reviews marked <span className="font-medium text-green">verified</span> are from confirmed orders on this platform.
          </p>
        </div>

        {/* ── Right: review list ─────────────────────────────────────── */}
        <div>
          {reviews.length === 0 ? (
            <p className="py-8 text-muted">No reviews yet — be the first.</p>
          ) : (
            <ul className="divide-y-0">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </ul>
          )}

          {/* Write review */}
          <div id="write-review" className="mt-8">
            {showForm ? (
              <WriteReviewForm productId={productId} onSubmitted={handleNewReview} />
            ) : (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="w-full border border-dashed border-[#d6c9b0] py-5 text-[13px] text-muted transition hover:border-[#c18a43] hover:text-[#6b3e2e]"
              >
                + Add your review
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
