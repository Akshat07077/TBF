import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="bg-green text-cream">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-cream/70">Bring it home</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">Bring better essentials home.</h2>
          <p className="mt-4 text-cream/80">Fresh products. Simple ordering. Flexible delivery.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/shop" variant="light">Shop Fresh</Button>
          <Button href="/subscription" className="border border-cream/40 bg-transparent text-cream hover:bg-cream hover:text-ink">
            Start a subscription
          </Button>
        </div>
      </div>
    </section>
  );
}
