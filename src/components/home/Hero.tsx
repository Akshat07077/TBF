import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative bg-ink text-cream">
      <div className="relative min-h-[72vh] lg:min-h-[86vh]">
        <Image
          src="/images/brand/gir-ghee-kitchen.jpg"
          alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/15" />
        <div className="relative flex min-h-[72vh] flex-col justify-end lg:min-h-[86vh]">
          <div className="shell pb-10 pt-28 lg:pb-14">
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
              <Button href="/shop" variant="light">
                Shop products
              </Button>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center border border-cream/40 px-5 text-[15px] tracking-wide text-cream hover:bg-cream hover:text-ink"
              >
                Explore our story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
