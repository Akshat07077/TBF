import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function FinalCta() {
  return (
    <section className="bg-green text-cream">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24">
        <div className="max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-cream/70">The kitchen</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4.2rem)]">Bring better ingredients into your everyday kitchen.</h2>
          <p className="mt-4 text-cream/80">Shop the essentials. Build a basket. Subscribe for the orders that repeat.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/shop" variant="light">Shop now</Button>
          <Link href="/subscription" className="inline-flex h-12 items-center justify-center border border-cream/40 px-5 text-[15px] tracking-wide text-cream hover:bg-cream hover:text-ink">
            Start a subscription
          </Link>
        </div>
      </div>
    </section>
  );
}
