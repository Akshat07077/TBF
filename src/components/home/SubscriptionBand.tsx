import { SubscriptionCard } from "@/components/subscription/SubscriptionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plans, subscriptionBenefits } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function SubscriptionBand() {
  return (
    <section className="bg-ink text-cream">
      <div className="shell py-16 md:py-24">
        <SectionHeading
          tone="light"
          eyebrow="Recurring orders"
          title="Your essentials, delivered automatically."
          text="Choose what you need. Choose how often. We'll handle the recurring orders."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="border border-white/15 bg-white/[0.04] text-cream transition hover:border-gold/50 [&_p]:text-cream/70">
              <SubscriptionCard plan={plan} href={`/subscription?plan=${plan.id}#builder`} />
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_auto] md:items-end">
          <ul className="grid gap-2 text-sm text-cream/80 sm:grid-cols-2">
            {subscriptionBenefits.map((benefit) => (
              <li key={benefit}>✓ {benefit}</li>
            ))}
          </ul>
          <Button href="#builder" variant="light">Start your subscription</Button>
        </div>
      </div>
    </section>
  );
}
