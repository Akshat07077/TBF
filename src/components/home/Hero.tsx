import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative bg-ink text-cream">
      <div className="relative min-h-[72vh] lg:min-h-[86vh]">
        <Image
          src="/images/brand/ghee-1.jpg"
          alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar beside a bowl of khichdi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/15" />
        <div className="relative flex min-h-[72vh] flex-col justify-end lg:min-h-[86vh]">
          <div className="shell grid items-end gap-8 pb-8 pt-28 lg:grid-cols-12 lg:pb-12">
            <div className="lg:col-span-7">
              <p className="kicker kicker-light">From farm to kitchen</p>
              <h1 className="display mt-4 max-w-3xl text-[clamp(3.1rem,6.8vw,6.2rem)] leading-[0.9]">
                Good food
                <br />
                starts with
                <br />
                <span className="italic">good ingredients.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-cream/80">
                Thoughtfully sourced Indian kitchen essentials, rooted in tradition and made for everyday cooking.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/shop" variant="light">Shop products</Button>
                <Link
                  href="/about"
                  className="inline-flex h-12 items-center justify-center border border-cream/40 px-5 text-[15px] tracking-wide text-cream hover:bg-cream hover:text-ink"
                >
                  Explore our story
                </Link>
              </div>
            </div>
            <Link
              href="/product/a2-gir-cow-desi-ghee"
              className="bg-cream p-5 text-ink lift lg:col-span-4 lg:col-start-9"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-gold">The everyday jar</p>
              <p className="mt-2 font-display text-[1.7rem] leading-tight tracking-[-0.03em]">A2 Gir Cow Desi Ghee</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">A familiar taste for the daily meal. Bilona ghee, in a 1 L jar.</p>
              <p className="mt-4 text-sm text-green">Shop ghee →</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
