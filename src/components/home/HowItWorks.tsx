import { howItWorks } from "@/data/site";

export function HowItWorks() {
  return (
    <section className="border-y border-line bg-cream">
      <div className="shell py-16 md:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">How it works</p>
        <h2 className="display mt-3 max-w-2xl text-[clamp(2rem,4vw,3.2rem)]">Your weekly essentials, simplified.</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step) => (
            <li key={step.step} className="border-t border-ink pt-4">
              <p className="font-display text-gold">{step.step}</p>
              <h3 className="mt-2 font-display text-2xl tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
