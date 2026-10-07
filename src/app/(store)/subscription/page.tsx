import { SubscriptionBuilder } from "@/components/subscription/SubscriptionBuilder";
import { subscriptionBenefits } from "@/data/site";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Subscriptions",
  description: "Set recurring deliveries from Three Brothers Farms and pause or skip whenever you need.",
};

export default function SubscriptionPage() {
  return (
    <div className="shell py-10 md:py-16" id="builder">
      <Suspense fallback={<p className="text-muted">Preparing the subscription form…</p>}>
        <SubscriptionBuilder />
      </Suspense>
      <section className="mt-16 border border-line bg-cream px-6 py-10 md:px-10">
        <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">Never run out of your essentials</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {subscriptionBenefits.map((benefit) => (
            <li key={benefit} className="text-sm text-ink-soft">✓ {benefit}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
