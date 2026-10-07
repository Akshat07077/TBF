import { Star } from "lucide-react";

export function Stars({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <p className="inline-flex items-center gap-1.5 text-sm text-ink-soft" aria-label={`${rating} out of 5`}>
      <Star size={14} className="fill-gold text-gold" aria-hidden />
      <span className="tabular-nums">{rating.toFixed(1)}</span>
      {typeof reviews === "number" ? <span className="text-muted">({reviews})</span> : null}
    </p>
  );
}
