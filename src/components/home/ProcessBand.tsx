import { processSteps } from "@/data/site";
import Image from "next/image";

export function ProcessBand() {
  return (
    <section className="bg-cream">
      <div className="shell grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-2 lift lg:col-span-5">
          <Image
            src="/images/brand/murrah-buffalo-ghee.jpg"
            alt="Three Brothers Farm A2 Desi Murrah Buffalo Ghee jar"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="kicker">From the farm to the kitchen</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">Prepared, then packed.</h2>
          <ol className="mt-8">
            {processSteps.map((step) => (
              <li key={step.step} className="grid grid-cols-[3.5rem_1fr] gap-3 border-t border-line py-4">
                <p className="font-display text-xl italic text-gold">{step.step}</p>
                <div>
                  <h3 className="font-display text-2xl tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
