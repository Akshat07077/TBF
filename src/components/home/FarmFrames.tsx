import { farmFrames } from "@/data/site";
import { businessConfig } from "@/lib/businessConfig";
import Image from "next/image";

export function FarmFrames() {
  const instagram = businessConfig.instagram.trim();
  return (
    <section className="shell py-16 md:py-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">From the farm</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">A look at the work.</h2>
        </div>
        {instagram ? (
          <a href={instagram} className="text-sm underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
            Follow on Instagram
          </a>
        ) : null}
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {farmFrames.map((frame) => (
          <li key={frame.src} className="relative aspect-[4/3] overflow-hidden bg-paper-2">
            <Image src={frame.src} alt={frame.alt} fill className="object-cover" sizes="33vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
