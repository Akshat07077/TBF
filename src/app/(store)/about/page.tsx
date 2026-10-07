import { journey } from "@/data/site";
import { businessConfig } from "@/lib/businessConfig";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Three Brothers Farms is built around making fresh, quality products easier to bring into everyday homes.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="shell grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Our story</p>
          <h1 className="display mt-4 text-[clamp(2.7rem,5.5vw,4.8rem)]">A simple idea, ready for the farm’s own words.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Three Brothers Farms is built around a simple idea — making fresh, quality products easier to bring into everyday homes.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            This page is a placeholder. Years in operation, farm size, certifications, and family history should be written by {businessConfig.name} and dropped in here. Nothing on this page invents those facts.
          </p>
        </div>
        <div className="relative aspect-[4/5] lg:col-span-5">
          <Image src="/images/farm.jpg" alt="A wheat field at sunrise" fill className="object-cover" sizes="40vw" priority />
        </div>
      </section>
      <section className="border-y border-line bg-cream">
        <div className="shell py-14">
          <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">How an order moves</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {journey.map((step, index) => (
              <li key={step.step} className="relative">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={step.image} alt={step.imageAlt} fill className="object-cover" sizes="25vw" />
                </div>
                <p className="mt-4 font-display text-gold">{step.step}</p>
                <h3 className="mt-1 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
                {index < journey.length - 1 ? (
                  <span className="mt-3 hidden text-xs uppercase tracking-[0.16em] text-muted md:block">Then</span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell grid gap-8 py-16 md:grid-cols-2">
        <div>
          <h2 className="display text-4xl">What the owner can replace</h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-soft">
            <li>The founding story, in the farm’s own voice.</li>
            <li>Photographs of the actual fields, packing table, and people.</li>
            <li>Phone, WhatsApp, email, and address — all live in one settings file.</li>
          </ul>
        </div>
        <div className="flex flex-col justify-end gap-3">
          <Link href="/shop" className="inline-flex h-12 items-center justify-center bg-green text-cream">Shop fresh</Link>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center border border-ink/15">Contact the farm</Link>
        </div>
      </section>
    </div>
  );
}
