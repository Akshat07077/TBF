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
            <p className="kicker kicker-light">Three Brothers Farms</p>
            <h1 className="display mt-4 max-w-3xl text-[clamp(3.1rem,6.8vw,6.2rem)] leading-[0.9]">
              Fresh farm
              <br />
              products,
              <br />
              <span className="italic">delivered.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream/80">
              A2 bilona ghee and cold-pressed oils from our farm kitchen — packed for the everyday Indian table.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop?collection=staples" variant="light">
                Shop the staples
              </Button>
              <Link
                href="#farm-story"
                className="inline-flex h-12 items-center justify-center border border-cream/40 px-5 text-[15px] tracking-wide text-cream hover:bg-cream hover:text-ink"
              >
                See the farm story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
