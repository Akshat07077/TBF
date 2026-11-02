import { FooterNewsletter } from "@/components/layout/FooterNewsletter";
import { Logo } from "@/components/ui/Logo";
import { businessConfig } from "@/lib/businessConfig";
import Link from "next/link";

const shopLinks = [
  { href: "/shop", label: "All products" },
  { href: "/shop?collection=staples", label: "Ghee & oils" },
  { href: "/categories", label: "Categories" },
  { href: "/subscription", label: "Subscriptions" },
  { href: "/product/a2-gir-cow-desi-ghee", label: "A2 Gir ghee" },
];

const helpLinks = [
  { href: "/about", label: "Our farm story" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "Account" },
];

const policyLinks = [
  { href: "/contact", label: "Shipping notes" },
  { href: "/contact", label: "Returns & replacements" },
  { href: "/contact", label: "Privacy" },
  { href: "/contact", label: "Terms" },
];

const trustMarks = ["A2 bilona ghee", "Cold pressed oils", "Farm kitchen", "No invented claims"];

export function Footer() {
  const phone = businessConfig.phone || businessConfig.placeholders.phone;
  const email = businessConfig.email || businessConfig.placeholders.email;
  const address = businessConfig.address || businessConfig.placeholders.address;

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#f3ead8] text-ink">
      {/* Soft farm-field wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 0% 20%, rgb(30 107 69 / 0.08), transparent 70%), radial-gradient(ellipse 40% 35% at 100% 10%, rgb(196 160 53 / 0.12), transparent 65%)",
        }}
      />

      {/* Trust ribbon */}
      <div className="relative border-b border-[#d9cbb2]">
        <div className="shell flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          {trustMarks.map((mark) => (
            <span key={mark} className="inline-flex items-center gap-2">
              <span className="text-gold" aria-hidden>
                ◆
              </span>
              {mark}
            </span>
          ))}
        </div>
      </div>

      <div className="relative shell grid gap-10 py-12 md:grid-cols-12 md:gap-8 lg:py-14">
        <div className="md:col-span-4 lg:col-span-3">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
            Three brothers. One farm kitchen. A2 bilona ghee and cold-pressed oils made for the everyday Indian table.
          </p>
          <p className="mt-3 text-xs text-muted">
            Free delivery over ₹{businessConfig.freeDeliveryThreshold} · Morning {businessConfig.morningWindow}
          </p>
        </div>

        <div className="md:col-span-4 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            {shopLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className="transition hover:text-green">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Visit</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            {helpLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className="transition hover:text-green">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Policies</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {policyLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-green">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">The farm</p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
            <p>
              <span className="font-medium text-ink">{businessConfig.name}</span>
              <br />
              {address}
            </p>
            <p>
              {phone}
              <br />
              {email}
            </p>
            <p>Hours: {businessConfig.hours}</p>
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Farm notes</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Batch updates, morning slots, and kitchen staples — straight to your inbox.
          </p>
          <FooterNewsletter />

          <div className="relative mt-6 flex items-center gap-3">
            {/* Decorative barley stalks */}
            <div aria-hidden className="pointer-events-none absolute -right-2 -top-6 hidden h-24 w-20 opacity-25 sm:block">
              <svg viewBox="0 0 80 96" fill="none" className="h-full w-full text-gold">
                <path d="M28 90 V18" stroke="currentColor" strokeWidth="2" />
                <path d="M40 90 V10" stroke="currentColor" strokeWidth="2" />
                <path d="M52 90 V22" stroke="currentColor" strokeWidth="2" />
                <path d="M28 28c-8-2-12-8-12-8M28 40c-8-2-12-8-12-8M28 52c-8-2-12-8-12-8" stroke="currentColor" strokeWidth="1.5" />
                <path d="M40 20c8-2 12-8 12-8M40 32c8-2 12-8 12-8M40 44c8-2 12-8 12-8" stroke="currentColor" strokeWidth="1.5" />
                <path d="M52 34c8-2 12-8 12-8M52 46c8-2 12-8 12-8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            {businessConfig.instagram ? (
              <a
                href={businessConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-[#5c4a32] text-cream transition hover:bg-green"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            ) : null}
            <Link
              href="/contact"
              className="grid h-10 place-items-center rounded-full border border-[#c4b49a] px-4 text-xs uppercase tracking-[0.14em] text-ink-soft transition hover:border-green hover:text-green"
            >
              Write to us
            </Link>
          </div>
        </div>
      </div>

      {/* Rolling-hill base */}
      <div className="relative">
        <svg
          aria-hidden
          className="block w-full text-[#c9a96a]"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          height={56}
        >
          <path
            fill="currentColor"
            d="M0,40 C180,70 320,10 480,28 C640,46 760,72 960,40 C1120,16 1280,8 1440,36 L1440,72 L0,72 Z"
          />
        </svg>
        <div className="bg-[#c9a96a]">
          <div className="shell flex flex-col gap-3 py-4 text-xs text-[#3f3426] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {businessConfig.name}. Grown with care for your kitchen.</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#3f3426]/10 px-3 py-1">UPI</span>
              <span className="rounded-full bg-[#3f3426]/10 px-3 py-1">Cards</span>
              <span className="rounded-full bg-[#3f3426]/10 px-3 py-1">Cash on delivery</span>
              <Link href="/admin" className="ml-1 underline-offset-2 hover:underline">
                Farm desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
