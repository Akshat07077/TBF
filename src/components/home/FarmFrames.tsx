import { farmFrames } from "@/data/site";
import { businessConfig } from "@/lib/businessConfig";
import Image from "next/image";

export function FarmFrames() {
  const instagram = businessConfig.instagram.trim();
  return (
    <section className="bg-ink text-cream">
      <div className="shell py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker kicker-light">From our farm</p>
            <h2 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">Follow the kitchen.</h2>
          </div>
          {instagram ? (
            <a href={instagram} className="text-sm text-gold-soft underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
              Follow our journey →
            </a>
          ) : null}
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3">
          {farmFrames.map((frame) => (
            <li key={frame.src} className="group relative aspect-square overflow-hidden bg-ink">
              <Image src={frame.src} alt={frame.alt} fill className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes="(max-width: 768px) 50vw, 560px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
