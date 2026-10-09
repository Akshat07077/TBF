const phrases = [
  "Farm sourced",
  "Traditional methods",
  "A2 Gir cow ghee",
  "Everyday oils",
  "From farm to kitchen",
  "Quality first",
  "Honest ingredients",
  "Delivered to your door",
];

export function MarqueeStrip({ tone = "cream" }: { tone?: "cream" | "ink" }) {
  const dark = tone === "ink";
  const items = [...phrases, ...phrases];

  return (
    <section
      className={`overflow-hidden border-y ${dark ? "border-white/10 bg-ink text-cream" : "border-line bg-white text-ink"}`}
      aria-label="Brand highlights"
    >
      <div className="marquee-track py-4">
        {items.map((phrase, index) => (
          <span key={`${phrase}-${index}`} className="flex items-center gap-8 px-4 text-[11px] uppercase tracking-[0.22em]">
            <span className={dark ? "text-gold-soft" : "text-gold"} aria-hidden>
              ◆
            </span>
            <span className={dark ? "text-cream/85" : "text-ink-soft"}>{phrase}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
