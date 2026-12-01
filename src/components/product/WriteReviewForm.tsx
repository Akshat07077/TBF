"use client";

import type { ProductReview } from "@/data/reviews";
import { Star } from "lucide-react";
import { useState } from "react";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          <Star
            size={28}
            className={
              n <= active
                ? "fill-gold text-gold"
                : "fill-transparent text-line"
            }
          />
        </button>
      ))}
      {active > 0 && (
        <span className="ml-2 text-sm text-muted">{LABELS[active]}</span>
      )}
    </div>
  );
}

export function WriteReviewForm({
  productId,
  onSubmitted,
}: {
  productId: string;
  onSubmitted: (review: ProductReview) => void;
}) {
  const [rating, setRating]   = useState(0);
  const [name,   setName]     = useState("");
  const [title,  setTitle]    = useState("");
  const [text,   setText]     = useState("");
  const [busy,   setBusy]     = useState(false);
  const [error,  setError]    = useState("");
  const [done,   setDone]     = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) { setError("Please select a star rating."); return; }
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, name, rating, title, text }),
      });
      const data = (await res.json()) as { review?: ProductReview; error?: string };
      if (!res.ok) { setError(data.error ?? "Could not submit. Try again."); return; }
      setDone(true);
      onSubmitted(data.review!);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-green/30 bg-green/5 p-6 text-center">
        <p className="text-2xl">🎉</p>
        <p className="mt-2 font-display text-xl tracking-[-0.02em] text-ink">
          Thank you for your review!
        </p>
        <p className="mt-1 text-sm text-muted">
          Your review has been submitted and will appear shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <p className="kicker">Write a review</p>
      <h3 className="display mt-2 text-2xl tracking-[-0.03em]">Share your experience</h3>

      <form onSubmit={submit} className="mt-5 space-y-4">
        {/* Star rating */}
        <div>
          <label className="mb-2 block text-[11px] uppercase tracking-[0.14em] text-muted">
            Your rating <span className="text-clay">*</span>
          </label>
          <StarPicker value={rating} onChange={setRating} />
        </div>

        {/* Name */}
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted" htmlFor="rv-name">
            Your name <span className="text-clay">*</span>
          </label>
          <input
            id="rv-name"
            className="field"
            placeholder="e.g. Priya S."
            maxLength={60}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Title */}
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted" htmlFor="rv-title">
            Review title <span className="text-clay">*</span>
          </label>
          <input
            id="rv-title"
            className="field"
            placeholder="e.g. Best ghee I've tried"
            maxLength={100}
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Body */}
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted" htmlFor="rv-text">
            Your review <span className="text-clay">*</span>
          </label>
          <textarea
            id="rv-text"
            className="field min-h-[100px] resize-y"
            placeholder="Tell us about the aroma, taste, packaging…"
            maxLength={1000}
            minLength={10}
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <p className="mt-1 text-right text-[11px] text-muted">{text.length}/1000</p>
        </div>

        {/* Error */}
        {error && (
          <p className="rounded border border-clay/30 bg-clay/10 px-3 py-2 text-sm text-clay" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="h-11 w-full rounded-full bg-green text-sm font-medium text-cream transition hover:bg-green-2 disabled:opacity-50"
        >
          {busy ? "Submitting…" : "Submit review →"}
        </button>
      </form>
    </div>
  );
}
