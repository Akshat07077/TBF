"use client";

import { businessConfig, whatsappHref } from "@/lib/businessConfig";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

type FaqItem = { q: string; a: string };

const categories: Array<{ label: string; items: FaqItem[] }> = [
  {
    label: "Products",
    items: [
      {
        q: "What do you actually sell?",
        a: "A2 bilona ghee from Gir cows and Murrah buffaloes, and cold-pressed mustard, groundnut, and sesame oils. All six products are in the shop.",
      },
      {
        q: "Are the products organic or certified?",
        a: "We only state what is on the packaging — bilona method, cold-pressed, A2 breed names. We do not invent organic seals, FSSAI marketing badges, or lab scores that have not been published by the farm.",
      },
      {
        q: "What does 'bilona method' mean?",
        a: "Bilona is the Vedic hand-churning process: whole milk is curdled, the curd is hand-churned in earthen pots to separate butter, and the butter is then slow-cooked into ghee. It is the method named on our ghee labels.",
      },
      {
        q: "What does 'cold-pressed' mean for the oils?",
        a: "Cold-pressed means the oil is extracted from seeds using mechanical pressure only, without applying heat. The oil retains its natural aroma, colour, and nutrients. No chemicals are added at any stage.",
      },
    ],
  },
  {
    label: "Orders & Delivery",
    items: [
      {
        q: "How does delivery work?",
        a: `Orders are delivered in the morning window ${businessConfig.morningWindow}. Delivery is ₹${businessConfig.deliveryFee} per order and free once your cart reaches ₹${businessConfig.freeDeliveryThreshold}.`,
      },
      {
        q: "Which areas do you deliver to?",
        a: "We are expanding. Use the pincode checker on any product page to confirm delivery to your address before you order.",
      },
      {
        q: "How do I track my order?",
        a: "Go to the Track My Order page, enter the email you used at checkout, verify with the OTP we send, and you will see your live order status.",
      },
      {
        q: "Can I change or cancel an order?",
        a: "Contact us on WhatsApp or the contact page as soon as possible. We can usually make changes before the order is packed for the morning slot.",
      },
    ],
  },
  {
    label: "Subscriptions",
    items: [
      {
        q: "Can I subscribe for regular deliveries?",
        a: "Yes. Set weekly or monthly deliveries for ghee and oils from the product page or the subscription builder. You can pause, skip, or change quantities from your account at any time.",
      },
      {
        q: "What happens if I want to skip a delivery?",
        a: "Log in to your account, go to Subscriptions, and hit Skip for that delivery. No charges are made for skipped deliveries.",
      },
    ],
  },
  {
    label: "Payments & Accounts",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "UPI, debit and credit cards, netbanking via Cashfree, and cash on delivery.",
      },
      {
        q: "Do I need an account to order?",
        a: "No. Guest checkout works without an account. Create one if you want to track orders across devices, manage subscriptions, or save your address.",
      },
      {
        q: "How do I reorder or ask a question?",
        a: "Use the shop to reorder, or reach us on WhatsApp from the site or the contact page. The admin panel is for the team managing catalog and orders.",
      },
    ],
  },
];

/* ── Single question row ─────────────────────────────────────────────────────── */
function FaqRow({
  item,
  index,
  isOpen,
  onToggle,
  globalIndex,
}: {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  globalIndex: number;
}) {
  return (
    <div className="border-b border-[#e8dfc8] last:border-0">
      <button
        type="button"
        className="flex w-full items-start gap-5 py-5 text-left sm:gap-6 sm:py-6"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        {/* Number */}
        <span className="mt-0.5 w-7 flex-shrink-0 font-display text-[13px] tabular-nums text-[#c18a43] sm:text-[14px]">
          {String(globalIndex + 1).padStart(2, "0")}
        </span>

        {/* Question */}
        <span className="flex-1 font-display text-[1.05rem] leading-snug tracking-[-0.02em] text-ink sm:text-[1.15rem]">
          {item.q}
        </span>

        {/* Toggle icon */}
        <span className={`mt-1 flex-shrink-0 text-[#c18a43] transition-transform duration-200 ${isOpen ? "rotate-0" : ""}`}>
          {isOpen ? <Minus size={16} strokeWidth={2} /> : <Plus size={16} strokeWidth={2} />}
        </span>
      </button>

      {/* Answer */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pl-12 pr-6 text-[14px] leading-[1.75] text-muted sm:pb-6 sm:pl-[52px] sm:text-[15px]">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Main FAQ section ────────────────────────────────────────────────────────── */
export function HomeFaq() {
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  function toggle(key: string) {
    setOpenKey(openKey === key ? null : key);
  }

  // Compute global index for numbering across all categories
  let globalCounter = 0;

  return (
    <section id="faq" className="scroll-mt-24 border-t border-[#e8dfc8] bg-[#faf8f4]">
      <div className="shell py-16 md:py-20">

        {/* ── Section header ──────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18a43]">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-ink">
              Straight answers<br />
              <span className="italic text-[#6b3e2e]">before you order.</span>
            </h2>
          </div>
          <p className="text-[14px] leading-relaxed text-muted lg:col-span-7 lg:pb-1 lg:max-w-xl">
            Everything we know about our products, delivery, and subscriptions — answered directly, without marketing language.
          </p>
        </div>

        {/* ── Categories ──────────────────────────────────────────── */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">

          {/* Left: category nav (desktop sticky) */}
          <nav
            aria-label="FAQ categories"
            className="hidden lg:col-span-3 lg:block lg:sticky lg:top-28 lg:self-start"
          >
            <ul className="space-y-1">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <a
                    href={`#faq-${cat.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block py-1.5 text-[13px] text-muted transition hover:text-ink"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: questions */}
          <div className="space-y-10 lg:col-span-9">
            {categories.map((cat) => {
              const catStart = globalCounter;
              globalCounter += cat.items.length;

              return (
                <div
                  key={cat.label}
                  id={`faq-${cat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="scroll-mt-32"
                >
                  {/* Category label */}
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c18a43]">
                    {cat.label}
                  </p>

                  {/* Questions */}
                  <div>
                    {cat.items.map((item, i) => {
                      const key = `${cat.label}-${i}`;
                      return (
                        <FaqRow
                          key={key}
                          item={item}
                          index={i}
                          globalIndex={catStart + i}
                          isOpen={openKey === key}
                          onToggle={() => toggle(key)}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* ── WhatsApp support footer ───────────────────────── */}
            <div className="border-t border-[#e8dfc8] pt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-[1.1rem] tracking-[-0.02em] text-ink">
                    Still have a question?
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    We reply on WhatsApp — usually within the hour on working days.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#d6c9b0] bg-white px-4 text-[13px] font-medium text-ink transition hover:border-[#c18a43] hover:text-[#6b3e2e]"
                  >
                    {/* WhatsApp icon inline */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-[#25d366]">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex h-10 items-center rounded-xl border border-[#d6c9b0] bg-white px-4 text-[13px] font-medium text-ink transition hover:border-[#c18a43] hover:text-[#6b3e2e]"
                  >
                    Contact page
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
