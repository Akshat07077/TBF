import { journey } from "@/data/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Three Brothers Farms brings fresh, quality products from the farm to everyday homes.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="shell grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Our story</p>
          <h1 className="display mt-4 text-[clamp(2.7rem,5.5vw,4.8rem)]">Farm, then home.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Three Brothers Farms is built around a simple idea — making fresh, quality products easier to bring into everyday homes.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            The work starts with what the farm has ready, moves through a careful pack, and arrives at the door on a schedule the household chooses.
          </p>
        </div>
        <div className="relative aspect-[4/5] lg:col-span-5">
          <Image src="/images/farm.jpg" alt="A wheat field at sunrise" fill className="object-cover" sizes="40vw" priority />
        </div>
      </section>
      <section className="border-y border-line bg-cream">
        <div className="shell py-14">
          <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">The journey to your home</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {journey.map((step) => (
              <li key={step.step}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={step.image} alt={step.imageAlt} fill className="object-cover" sizes="25vw" />
                </div>
                <p className="mt-4 font-display text-gold">{step.step}</p>
                <h3 className="mt-1 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell grid gap-8 py-16 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
          <Image src="/images/brand/ghee-3.jpg" alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar" fill className="object-cover" sizes="50vw" />
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">The products</p>
          <h2 className="display mt-3 text-4xl">Ghee and oil, first.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            The shop leads with ghee and cooking oils, then the rest of the kitchen list. Order once, or set the same basket to repeat.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="inline-flex h-12 items-center justify-center bg-green px-5 text-cream">Shop fresh</Link>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center border border-ink/15 px-5">Contact the farm</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
