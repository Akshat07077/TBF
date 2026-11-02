"use client";

import { businessConfig } from "@/lib/businessConfig";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "What do you actually sell?",
    a: "A2 bilona ghee (Gir cow and Murrah buffalo) and cold-pressed mustard, groundnut, and sesame oils, plus a wider pantry list in the shop.",
  },
  {
    q: "How does delivery work?",
    a: `Orders use the morning window ${businessConfig.morningWindow}. Delivery is ₹${businessConfig.deliveryFee}, and free once your cart reaches ₹${businessConfig.freeDeliveryThreshold}.`,
  },
  {
    q: "Can I subscribe?",
    a: "Yes. Set weekly or monthly deliveries for ghee and oils, then pause, skip, or change quantities from your account.",
  },
  {
    q: "Are the products organic / certified?",
    a: "We only state what is on the packaging — bilona method, cold-pressed, breed names. We do not invent organic or FSSAI marketing claims here.",
  },
  {
    q: "How do I reorder or ask a question?",
    a: "Use the shop, WhatsApp from the site, or the contact page. Farm desk (admin) is for the team managing catalog and orders.",
  },
];

export function HomeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-line bg-cream">
      <div className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">FAQs</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.2rem)]">Straight answers before you order.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">Tap a question to open the answer.</p>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen ? "border-gold/50 shadow-[0_10px_28px_-18px_rgba(28,25,21,0.35)]" : "border-line"
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="font-display text-xl tracking-[-0.02em] sm:text-2xl">{item.q}</span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-cream text-ink transition ${
                      isOpen ? "rotate-180 bg-green text-cream border-green" : ""
                    }`}
                  >
                    <ChevronDown size={18} aria-hidden />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl px-5 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:pb-6 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
