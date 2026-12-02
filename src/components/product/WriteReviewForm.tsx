"use client";

import type { ProductReview } from "@/data/reviews";
import { Star } from "lucide-react";
import { useState } from "react";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

const inputCls =
  "h-11 w-full rounded-lg border border-[#d6c9b0] bg-white px-3.5 text-[14px] text-ink outline-none placeholder:text-[#b8a898] transition focus:border-[#c18a43] focus:ring-2 focus:ring-[#c18a43]/15";

function FieldLabel({ htmlFor, label, required }: { htmlFor: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
      {label}
      {required && <span className="text-clay" aria-hidden>*</span>}
    </label>
  );
}

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110 focus:outline-none"
        >
          <Star
            size={28}
            className={n <= active ? "fill-[#c18a43] text-[#c18a43]" : "fill-transparent text-[#d6c9b0]"}
          />
        </button>
      ))}
      {active > 0 && (
        <span className="ml-1.5 text-[13px] font-medium text-muted">{LABELS[active]}</span>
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
  const [rating, setRating] = useState(0);
  const [name,   setName]   = useState("");
  const [title,  setTitle]  = useState("");
  const [text,   setText]   = useState("");
  const [busy,   setBusy]   = useState(false);
  const [error,  setError]  = useState("");
  const [done,   setDone]   = useState(false);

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
      <div className="rounded-xl border border-green/20 bg-green/5 px-5 py-8 text-center">
        <p className="text-2xl">✓</p>
        <p className="mt-2 font-display text-xl text-ink">Thank you for your review!</p>
        <p className="mt-1 text-[13px] text-muted">It will appear here once approved.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#e8dfc8] bg-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">Write a review</p>
      <h3 className="mt-1.5 font-display text-xl tracking-[-0.02em] text-ink">Share your experience</h3>

      <form onSubmit={submit} className="mt-5 space-y-4">
        {/* Stars */}
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Your rating <span className="text-clay">*</span>
          </p>
          <StarPicker value={rating} onChange={setRating} />
        </div>

        {/* Name */}
        <div>
          <FieldLabel htmlFor="rv-name" label="Your name" required />
          <input id="rv-name" className={inputCls} placeholder="e.g. Priya S." maxLength={60} required value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        {/* Title */}
        <div>
          <FieldLabel htmlFor="rv-title" label="Review title" required />
          <input id="rv-title" className={inputCls} placeholder="e.g. Best ghee I've tried" maxLength={100} required value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        {/* Body */}
        <div>
          <FieldLabel htmlFor="rv-text" label="Your review" required />
          <textarea
            id="rv-text"
            className={`${inputCls} min-h-[100px] resize-y py-3`}
            placeholder="Tell us about the aroma, taste, packaging…"
            maxLength={1000}
            minLength={10}
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <p className="mt-1 text-right text-[11px] text-muted">{text.length}/1000</p>
        </div>

        {error && (
          <p className="rounded-lg border border-clay/30 bg-clay/8 px-3 py-2 text-[13px] text-clay" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#6b5f3a] text-sm font-semibold text-cream transition hover:bg-[#47291f] disabled:opacity-50"
        >
          {busy ? "Submitting…" : "Submit review →"}
        </button>
      </form>
    </div>
  );
}
