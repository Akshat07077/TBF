import { journey } from "@/data/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Three Brothers Farms brings ghee, oils, and everyday kitchen staples from the farm to the table.",
};

const beliefs = [
  { title: "Where we come from", text: "A farm brand, built around the ingredients an Indian kitchen uses every day." },
  { title: "What we believe", text: "Good food starts with good ingredients. The rest of the meal follows from there." },
  { title: "How we work", text: "Source, check, pack, and deliver. You choose the basket, and whether it repeats." },
  { title: "What we bring to your kitchen", text: "Ghee, cooking oils, and the staples beside them — ordered once, or on a schedule." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="shell grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="kicker">Our story</p>
          <h1 className="display mt-4 text-[clamp(2.7rem,5.5vw,4.8rem)]">From farm to kitchen.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Three Brothers Farms is for the ingredients that make everyday Indian food taste like home.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            The shop leads with A2 Gir cow ghee, Murrah buffalo ghee, and cold-pressed mustard, groundnut, and sesame oils. Order once, or set the same basket to repeat.
          </p>
        </div>
        <div className="relative aspect-[4/5] lg:col-span-5">
          <Image src="/images/brand/gir-ghee-kitchen.jpg" alt="Three Brothers Farm A2 Gir Cow Desi Ghee jar" fill className="object-cover" sizes="40vw" priority />
        </div>
      </section>
      <section className="border-y border-line bg-cream">
        <div className="shell grid gap-8 py-14 md:grid-cols-2">
          {beliefs.map((item) => (
            <article key={item.title}>
              <h2 className="font-display text-3xl tracking-[-0.03em]">{item.title}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="shell py-16">
        <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">How it reaches the kitchen</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {journey.map((step) => (
            <li key={step.step}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={step.image} alt={step.imageAlt} fill className="object-cover" sizes="25vw" />
              </div>
              <p className="mt-4 font-display italic text-gold">{step.step}</p>
              <h3 className="mt-1 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="inline-flex h-12 items-center justify-center bg-green px-5 text-cream">Shop products</Link>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center border border-ink/15 px-5">Contact the farm</Link>
        </div>
      </section>
    </div>
  );
}
