import { businessConfig } from "@/lib/businessConfig";
import { Leaf, Truck, Droplets, Clock } from "lucide-react";

const facts = [
  {
    icon: Leaf,
    title: "Bilona ghee",
    text: "Hand-churned A2 Gir cow and Murrah buffalo ghee.",
  },
  {
    icon: Droplets,
    title: "Cold-pressed oils",
    text: "Mustard, groundnut, and sesame — traditionally extracted.",
  },
  {
    icon: Truck,
    title: `Free delivery over ₹${businessConfig.freeDeliveryThreshold}`,
    text: `Otherwise ₹${businessConfig.deliveryFee} per order.`,
  },
  {
    icon: Clock,
    title: `Morning ${businessConfig.morningWindow}`,
    text: "Orders packed for the morning delivery window.",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-cream" aria-label="Verifiable farm facts">
      <div className="shell py-5 sm:py-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <li key={fact.title} className="flex gap-3">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-white text-green">
                  <Icon size={16} strokeWidth={1.75} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-gold sm:text-[11px]">{fact.title}</p>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{fact.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
