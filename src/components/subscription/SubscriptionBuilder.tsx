"use client";

import { useCart } from "@/components/providers/Providers";
import { plans, subscriptionBenefits, weekDays } from "@/data/site";
import { useCatalogProducts } from "@/lib/catalogStore";
import { formatINR, frequencyLabel } from "@/lib/format";
import { Minus, Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { Frequency } from "@/types";

/* ── Shared input style ───────────────────────────────────────────────────────── */
const selectCls =
  "h-11 w-full appearance-none border-b border-[#d6c4a0] bg-transparent px-0 text-[14px] text-[#1e1108] outline-none transition focus:border-[#c18a43] cursor-pointer";

const dateCls =
  "h-11 w-full border-b border-[#d6c4a0] bg-transparent px-0 text-[14px] text-[#1e1108] outline-none transition focus:border-[#c18a43]";

/* ── Inline quantity control ─────────────────────────────────────────────────── */
function InlineQty({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6c4a0] text-[#7a6a5a] transition hover:border-[#c18a43] hover:text-[#1e1108] disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        <Minus size={13} />
      </button>
      <span className="w-6 text-center font-display text-[1.4rem] leading-none tracking-tight text-[#1e1108]">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6c4a0] text-[#7a6a5a] transition hover:border-[#c18a43] hover:text-[#1e1108]"
        aria-label="Increase quantity"
      >
        <Plus size={13} />
      </button>
    </div>
  );
}

/* ── Section label ───────────────────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#c18a43]">
      {children}
    </p>
  );
}

/* ── Main ────────────────────────────────────────────────────────────────────── */
export function SubscriptionBuilder() {
  const catalog = useCatalogProducts();
  const subscribable = catalog.filter((p) => p.subscriptionAvailable && p.available);
  const params = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  const requested = params.get("product");
  const requestedPlan = params.get("plan");
  const initial = subscribable.find((p) => p.slug === requested) ?? subscribable[0];
  const initialFrequency: Frequency =
    requestedPlan === "daily" || requestedPlan === "weekly" || requestedPlan === "monthly"
      ? requestedPlan
      : "monthly";

  const [pickedProduct, setPickedProduct]     = useState<{ key: string | null; id: string } | null>(null);
  const [quantity,      setQuantity]          = useState(1);
  const [pickedFreq,    setPickedFreq]        = useState<{ key: string | null; value: Frequency } | null>(null);
  const [deliveryDay,   setDeliveryDay]       = useState("Monday");
  const [monthDay,      setMonthDay]          = useState("1");
  const [startDate,     setStartDate]         = useState("");
  const [error,         setError]             = useState("");

  const productId  = pickedProduct?.key === requested ? pickedProduct.id : initial.id;
  const frequency  = pickedFreq?.key === (requestedPlan ?? "") ? pickedFreq.value : initialFrequency;
  const product    = useMemo(() => subscribable.find((p) => p.id === productId) ?? subscribable[0]!, [productId, subscribable]);
  const dayLabel   = frequency === "daily" ? "Every day" : frequency === "monthly" ? `Day ${monthDay}` : deliveryDay;

  function start() {
    if (!product)   { setError("Choose a product to continue."); return; }
    if (!startDate) { setError("Choose a start date."); return; }
    addItem({ productId: product.id, quantity, mode: "subscribe", frequency, deliveryDay: dayLabel, startDate });
    window.setTimeout(() => router.push("/checkout"), 0);
  }

  return (
    <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-20">

      {/* ── Left: editorial intro ─────────────────────────────────── */}
      <div className="lg:col-span-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#c18a43]">
          Subscriptions
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.06] tracking-[-0.035em] text-[#1e1108]">
          Your essentials,<br />
          <span className="italic text-[#6b3e2e]">on repeat.</span>
        </h1>
        <p className="mt-5 text-[14px] leading-[1.75] text-[#7a6a5a]">
          Choose the product, set the rhythm, and we handle the rest. Pause or skip whenever life changes.
        </p>

        {/* How it works — numbered, no icons */}
        <ol className="mt-8 space-y-5 border-t border-[#ecdfc8] pt-7">
          {[
            "Choose a product and quantity.",
            "Set daily, weekly, or monthly delivery.",
            "Pick a start date and check out.",
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-4">
              <span className="mt-0.5 font-display text-[1.1rem] leading-none text-[#c18a43] opacity-60">
                0{i + 1}
              </span>
              <span className="text-[14px] leading-snug text-[#4a3828]">{step}</span>
            </li>
          ))}
        </ol>

        {/* Benefits — minimal */}
        <ul className="mt-7 space-y-2 border-t border-[#ecdfc8] pt-6">
          {subscriptionBenefits.map((b) => (
            <li key={b} className="flex items-center gap-2 text-[13px] text-[#7a6a5a]">
              <span className="text-[#c18a43]">—</span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Right: form — no box, pure editorial flow ─────────────── */}
      <form
        className="lg:col-span-8"
        onSubmit={(e) => { e.preventDefault(); start(); }}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#9a8878]">
          Build a subscription
        </p>

        {/* ── Product ── */}
        <div className="mt-6">
          <SectionLabel>Product</SectionLabel>
          <div className="relative mt-3">
            <select
              className={selectCls}
              value={productId}
              onChange={(e) => setPickedProduct({ key: requested, id: e.target.value })}
              style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c18a43' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 2px center",
                paddingRight: "24px",
              }}
            >
              {subscribable.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {formatINR(item.price)} / {item.unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Quantity ── */}
        <div className="mt-8 flex items-end justify-between">
          <div>
            <SectionLabel>Quantity</SectionLabel>
            <div className="mt-3">
              <InlineQty value={quantity} onChange={setQuantity} />
            </div>
          </div>
          <p className="pb-1 text-[13px] text-[#9a8878]">
            {quantity} × {product?.unit}
          </p>
        </div>

        {/* ── Frequency — inline text toggle, no cards ── */}
        <div className="mt-8">
          <SectionLabel>Frequency</SectionLabel>
          <div className="mt-3 flex border-b border-[#ecdfc8]">
            {plans.map((plan) => {
              const active = frequency === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPickedFreq({ key: requestedPlan ?? "", value: plan.id })}
                  className={`relative pb-3 pr-8 text-left transition-colors duration-150 ${
                    active ? "text-[#1e1108]" : "text-[#9a8878] hover:text-[#4a3828]"
                  }`}
                >
                  <span className={`block text-[15px] font-semibold leading-snug`}>
                    {plan.name}
                  </span>
                  <span className={`block text-[11px] leading-snug mt-0.5 ${active ? "text-[#c18a43]" : "text-[#b0a090]"}`}>
                    {plan.text}
                  </span>
                  {active && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#c18a43]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Weekly day — text pills ── */}
        {frequency === "weekly" && (
          <div className="mt-7">
            <SectionLabel>Delivery day</SectionLabel>
            <div className="mt-3 flex flex-wrap gap-2">
              {weekDays.map((d) => {
                const active = deliveryDay === d;
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDeliveryDay(d)}
                    className={`h-9 border-b-2 px-3 text-[13px] transition-all duration-150 ${
                      active
                        ? "border-[#c18a43] font-semibold text-[#1e1108]"
                        : "border-transparent text-[#9a8878] hover:text-[#4a3828]"
                    }`}
                  >
                    {d.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Monthly day ── */}
        {frequency === "monthly" && (
          <div className="mt-7">
            <SectionLabel>Day of month</SectionLabel>
            <div className="relative mt-3">
              <select
                className={selectCls}
                value={monthDay}
                onChange={(e) => setMonthDay(e.target.value)}
                style={{
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c18a43' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 2px center",
                  paddingRight: "24px",
                }}
              >
                {Array.from({ length: 28 }, (_, i) => String(i + 1)).map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* ── Start date ── */}
        <div className="mt-7">
          <SectionLabel>Start date</SectionLabel>
          <input
            className={dateCls + " mt-3"}
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        {/* ── Summary — editorial text block, no box ── */}
        {product && (
          <div className="mt-8 border-t border-[#ecdfc8] pt-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9a8878]">
              Your subscription
            </p>
            <div className="mt-3 flex items-baseline justify-between gap-6">
              <div>
                <p className="font-display text-[1.5rem] leading-tight tracking-[-0.025em] text-[#1e1108]">
                  {product.name}
                </p>
                <p className="mt-1 text-[13px] text-[#7a6a5a]">
                  {quantity} × {product.unit} · {frequencyLabel(frequency)} · {dayLabel}
                </p>
              </div>
              <p className="flex-shrink-0 font-display text-[1.5rem] leading-tight tracking-[-0.025em] text-[#1e1108]">
                {formatINR(product.price * quantity)}
              </p>
            </div>
            <p className="mt-1 text-right text-[11px] text-[#9a8878]">per delivery</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="mt-4 text-[13px] text-red-600" role="alert">{error}</p>
        )}

        {/* ── CTA ── */}
        <div className="mt-7">
          <button
            type="submit"
            className="group relative w-full overflow-hidden py-4 text-[14px] font-bold tracking-[0.04em] text-[#f4ede0] transition-all duration-200 bg-[#4a3c1e] hover:bg-[#1e1108] active:scale-[0.99]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Start subscription →</span>
          </button>
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.16em] text-[#b0a090]">
            Pause anytime · Skip a delivery · Change quantities
          </p>
        </div>
      </form>
    </div>
  );
}
