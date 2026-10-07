import { trustItems } from "@/data/site";

export function TrustStrip() {
  return (
    <section className="border-b border-line" aria-label="Why households order here">
      <div className="shell grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:py-0">
        {trustItems.map((item, index) => (
          <div key={item.index} className={`py-2 lg:px-6 lg:py-8 ${index > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <p className="font-display text-lg text-gold">{item.index}</p>
            <h2 className="mt-2 text-base font-medium">{item.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
