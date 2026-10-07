import { plans } from "@/data/site";
import { cn } from "@/lib/format";
import type { Frequency } from "@/types";
import Link from "next/link";

export function SubscriptionCard({
  plan,
  active = false,
  href,
}: {
  plan: (typeof plans)[number];
  active?: boolean;
  href?: string;
}) {
  const className = cn(
    "block border px-5 py-5 text-left transition-colors",
    active ? "border-ink bg-white" : "border-line bg-transparent hover:border-ink/30",
  );
  const inner = (
    <>
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold">{plan.name}</p>
      <p className="mt-2 font-display text-2xl tracking-[-0.03em]">{plan.name === "Daily" ? "Every morning" : plan.name === "Weekly" ? "Once a week" : "Once a month"}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{plan.text}</p>
    </>
  );
  if (href) return <Link href={href} className={className}>{inner}</Link>;
  return <div className={className}>{inner}</div>;
}

export function frequencyFromParam(value: string | null): Frequency {
  if (value === "daily" || value === "weekly" || value === "monthly") return value;
  return "weekly";
}
