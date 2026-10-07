export function TestimonialCard({
  quote,
  name,
  detail,
}: {
  quote: string;
  name: string;
  detail: string;
}) {
  return (
    <figure className="border-t border-line pt-6">
      <blockquote className="font-display text-[1.65rem] leading-[1.25] tracking-[-0.03em] text-ink sm:text-[2rem]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center justify-between gap-3 text-sm">
        <span>
          <span className="text-ink">{name}</span>
          <span className="text-muted"> · {detail}</span>
        </span>
        <span className="text-[11px] uppercase tracking-[0.16em] text-gold">Sample</span>
      </figcaption>
    </figure>
  );
}
