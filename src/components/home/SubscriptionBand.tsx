import { Button } from "@/components/ui/Button";
import { plans, subscriptionBenefits } from "@/data/site";
import Link from "next/link";

export function SubscriptionBand() {
  return (
    <section id="subscriptions" className="scroll-mt-24 bg-ink text-cream">
      <div className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="kicker kicker-light">Subscriptions</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.6rem)]">Ghee and oil on a schedule you control.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/75">
            Set weekly or monthly deliveries for the staples you reorder. Pause, skip, or change quantities from your account.
          </p>
          <ul className="mt-7 space-y-2 text-sm text-cream/80">
            {subscriptionBenefits.slice(0, 4).map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="text-gold-soft">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/subscription" variant="light">
              Build a subscription
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          {plans.map((plan) => (
            <Link
              key={plan.id}
              href={`/subscription?plan=${plan.id}#builder`}
              className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 transition hover:border-gold/50 hover:bg-white/[0.07]"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">{plan.name}</p>
              <p className="mt-3 font-display text-2xl tracking-[-0.03em]">{plan.name} rhythm</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{plan.text}</p>
              <p className="mt-5 text-sm text-cream">Start →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
