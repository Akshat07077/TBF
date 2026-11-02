import { FooterNewsletter } from "@/components/layout/FooterNewsletter";
import { Logo } from "@/components/ui/Logo";
import { businessConfig } from "@/lib/businessConfig";
import Link from "next/link";

const shopLinks = [
  { href: "/shop", label: "All products" },
  { href: "/shop?collection=staples", label: "Ghee & oils" },
  { href: "/categories", label: "Categories" },
  { href: "/subscription", label: "Subscriptions" },
];

const helpLinks = [
  { href: "/about", label: "Our story" },
  { href: "/#faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "Account" },
];

const policyLinks = [
  { href: "/contact", label: "Shipping" },
  { href: "/contact", label: "Returns" },
  { href: "/contact", label: "Privacy" },
  { href: "/contact", label: "Terms" },
];

const trustMarks = ["A2 bilona ghee", "Cold pressed oils", "Farm kitchen", "Honest labels"];

export function Footer() {
  const phone = businessConfig.phone || businessConfig.placeholders.phone;
  const email = businessConfig.email || businessConfig.placeholders.email;
  const address = businessConfig.address || businessConfig.placeholders.address;

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#f3ead8] text-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 0% 20%, rgb(30 107 69 / 0.08), transparent 70%), radial-gradient(ellipse 40% 35% at 100% 10%, rgb(196 160 53 / 0.1), transparent 65%)",
        }}
      />

      <div className="relative border-b border-[#d9cbb2]">
        <div className="shell flex gap-4 overflow-x-auto py-2.5 text-[10px] uppercase tracking-[0.16em] text-ink-soft [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-x-5 sm:overflow-visible sm:py-3 sm:text-[11px] [&::-webkit-scrollbar]:hidden">
          {trustMarks.map((mark) => (
            <span key={mark} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap">
              <span className="text-gold" aria-hidden>
                ◆
              </span>
              {mark}
            </span>
          ))}
        </div>
      </div>

      <div className="relative shell py-8 md:py-12 lg:py-14">
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4 lg:col-span-3">
              <Logo compact />
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-ink-soft sm:mt-4 sm:text-sm">
                Three brothers. One farm kitchen. A2 bilona ghee and cold-pressed oils for everyday cooking.
              </p>
              <p className="mt-2 text-[11px] text-muted sm:text-xs">
                Free delivery over ₹{businessConfig.freeDeliveryThreshold}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 md:col-span-5 lg:col-span-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[11px]">Shop</p>
                <ul className="mt-2.5 space-y-2 text-[13px] text-ink-soft sm:mt-3 sm:space-y-2.5 sm:text-sm">
                  {shopLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className="transition hover:text-green">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[11px]">Visit</p>
                <ul className="mt-2.5 space-y-2 text-[13px] text-ink-soft sm:mt-3 sm:space-y-2.5 sm:text-sm">
                  {helpLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className="transition hover:text-green">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink sm:mt-5 sm:text-[11px]">
                  Policies
                </p>
                <ul className="mt-2 space-y-1.5 text-[13px] text-ink-soft sm:mt-2.5 sm:space-y-2 sm:text-sm">
                  {policyLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition hover:text-green">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hidden text-sm leading-relaxed text-ink-soft lg:col-span-2 lg:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">The farm</p>
              <div className="mt-3 space-y-2.5">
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

            <div className="md:col-span-3 lg:col-span-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[11px]">Farm notes</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft sm:mt-3 sm:text-sm">
                Fresh batches and morning slots — in your inbox.
              </p>
              <FooterNewsletter />
              <div className="mt-4 flex items-center gap-2.5 sm:mt-5 sm:gap-3">
                {businessConfig.instagram ? (
                  <a
                    href={businessConfig.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#5c4a32] text-cream transition hover:bg-green sm:h-10 sm:w-10"
                    aria-label="Instagram"
                  >
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  className="grid h-9 place-items-center rounded-full border border-[#c4b49a] px-3.5 text-[11px] uppercase tracking-[0.12em] text-ink-soft transition hover:border-green hover:text-green sm:h-10 sm:px-4 sm:text-xs"
                >
                  Write to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <svg
          aria-hidden
          className="block h-8 w-full text-[#c9a96a] sm:h-12"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,40 C180,70 320,10 480,28 C640,46 760,72 960,40 C1120,16 1280,8 1440,36 L1440,72 L0,72 Z"
          />
        </svg>
        <div className="bg-[#c9a96a]">
          <div className="shell flex flex-col gap-2 py-3 text-[11px] text-[#3f3426] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-4 sm:text-xs">
            <p>© 2026 {businessConfig.name}</p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="rounded-full bg-[#3f3426]/10 px-2.5 py-0.5">UPI</span>
              <span className="rounded-full bg-[#3f3426]/10 px-2.5 py-0.5">Cards</span>
              <span className="rounded-full bg-[#3f3426]/10 px-2.5 py-0.5">COD</span>
              <Link href="/admin" className="underline-offset-2 hover:underline">
                Farm desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
