import Link from "next/link";

export function SubscriptionGlance() {
  return (
    <section className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">Your subscription</p>
          <h2 className="display mt-3 text-3xl md:text-4xl">After you start, it stays in your hands.</h2>
          <p className="mt-3 text-sm text-muted">A2 Gir Cow Desi Ghee · 1 L · Every week</p>
          <p className="mt-1 text-sm text-muted">Next delivery: Monday</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            Pause, skip, change the quantity, or change how often it repeats.
          </p>
        </div>
        <Link href="/account" className="inline-flex h-12 items-center justify-center border border-ink/15 px-5 text-sm hover:bg-white">
          Manage
        </Link>
      </div>
    </section>
  );
}
