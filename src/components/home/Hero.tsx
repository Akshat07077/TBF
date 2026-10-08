import { Button } from "@/components/ui/Button";
import { businessConfig } from "@/lib/businessConfig";
import Image from "next/image";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="shell flex min-h-[78vh] flex-col justify-end py-8 sm:min-h-[84vh] sm:py-12 lg:min-h-[88vh] lg:py-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">From our farm to your home</p>
        <h1 className="display mt-4 max-w-5xl text-[clamp(3.1rem,7.4vw,6.6rem)] leading-[0.92]">
          Freshness,
          <br />
          delivered naturally.
        </h1>
        <div className="mt-8 grid items-end gap-6 lg:mt-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-paper-2 lg:col-span-8 lg:aspect-[16/9]">
            <Image
              src="/images/brand/ghee-1.jpg"
              alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar beside a bowl of khichdi"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-sm text-base leading-relaxed text-muted">
              Farm-fresh essentials, thoughtfully selected and delivered to your doorstep.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href="/shop">Shop Fresh</Button>
              <Button href="/subscription" variant="secondary">Explore Subscriptions</Button>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">
              Morning window {businessConfig.morningWindow}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
