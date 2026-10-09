import { trustItems } from "@/data/site";
import { Leaf, Package, ShieldCheck, Sprout } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [Sprout, Leaf, ShieldCheck, Package];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-paper" aria-label="Why households order here">
      <div className="shell py-6 sm:py-8">
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {trustItems.map((item, index) => {
            const Icon = icons[index] ?? Sprout;
            return (
              <li key={item.title}>
                <div className="flex h-full min-h-[6.5rem] flex-col justify-between gap-3 border border-line bg-cream px-3.5 py-3.5 transition hover:border-gold/55 hover:bg-white sm:min-h-[7rem] sm:px-4 sm:py-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-medium uppercase leading-snug tracking-[0.14em] text-gold sm:text-[11px]">
                      {item.title}
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center border border-line bg-white text-green">
                      <Icon size={15} strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                  <p className="text-[13px] leading-snug text-ink-soft sm:text-sm">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
