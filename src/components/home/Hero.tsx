import { Button } from "@/components/ui/Button";
import { businessConfig } from "@/lib/businessConfig";
import Image from "next/image";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="shell grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6 lg:pb-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Farm to home</p>
          <h1 className="display mt-4 text-[clamp(2.75rem,6vw,5.35rem)]">
            Freshness from our farm, straight to your home.
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted">
            Discover fresh, carefully sourced products and get them delivered to your doorstep on your schedule.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/shop">Shop Fresh</Button>
            <Button href="/subscription" variant="secondary">Explore Subscriptions</Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-6">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Window</dt>
              <dd className="mt-1 font-display text-xl tracking-[-0.03em]">Morning</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Repeat</dt>
              <dd className="mt-1 font-display text-xl tracking-[-0.03em]">Pause any time</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Pay</dt>
              <dd className="mt-1 font-display text-xl tracking-[-0.03em]">UPI or cash</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">Morning window {businessConfig.morningWindow}. Slots are chosen at checkout.</p>
        </div>
        <div className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2 sm:aspect-[5/4]">
              <Image
                src="/images/selection.jpg"
                alt="Baskets of bitter gourd, cucumbers, carrots, and chillies"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 border border-line bg-cream p-4 sm:absolute sm:bottom-4 sm:left-4 sm:mt-0 sm:w-56">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Morning window</p>
              <p className="mt-1 font-display text-[1.7rem] leading-none tracking-[-0.03em]">{businessConfig.morningWindow}</p>
              <p className="mt-2 text-sm text-muted">Milk, curd, and greens can repeat on a schedule.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
