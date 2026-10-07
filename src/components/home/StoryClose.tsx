import { journey, sampleNotes } from "@/data/site";
import { TestimonialCard } from "@/components/testimonial/TestimonialCard";
import Image from "next/image";
import Link from "next/link";

export function StoryClose() {
  return (
    <>
      <section className="shell py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">From the farm</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">Farm, then home.</h2>
          </div>
          <Link href="/about" className="hidden text-sm underline-offset-4 hover:underline sm:inline">
            Read the story
          </Link>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((step) => (
            <li key={step.step}>
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                <Image src={step.image} alt={step.imageAlt} fill className="object-cover" sizes="25vw" />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-gold">{step.step}</p>
              <h3 className="mt-1 font-display text-2xl tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-t border-line bg-cream">
        <div className="shell grid gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Sample notes</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3rem)]">Replace these with real customers.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              The quotes below are written for the demonstration. They are not reviews from a live store.
            </p>
          </div>
          <div className="space-y-10">
            {sampleNotes.map((note) => (
              <TestimonialCard key={note.id} quote={note.quote} name={note.name} detail={note.detail} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
