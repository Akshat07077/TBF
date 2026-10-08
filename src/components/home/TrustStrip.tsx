import { trustItems } from "@/data/site";

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-paper" aria-label="Why households order here">
      <div className="shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {trustItems.map((item) => (
          <div key={item.title}>
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-gold">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
