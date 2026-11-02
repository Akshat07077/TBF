import { Logo } from "@/components/ui/Logo";
import { businessConfig, defaultWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import Link from "next/link";

export function Footer() {
  const contacts = [
    businessConfig.phone || businessConfig.placeholders.phone,
    businessConfig.email || businessConfig.placeholders.email,
    businessConfig.address || businessConfig.placeholders.address,
  ];

  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="shell grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
            A2 bilona ghee and cold-pressed oils from Three Brothers Farms — packed for the everyday kitchen.
          </p>
          <p className="mt-3 text-sm text-cream/50">
            Free delivery over ₹{businessConfig.freeDeliveryThreshold} · Morning {businessConfig.morningWindow}
          </p>
          <a
            href={whatsappHref(defaultWhatsappMessage)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-11 items-center bg-cream px-4 text-sm text-ink hover:bg-white"
          >
            Order on WhatsApp
          </a>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/50">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-gold-soft">All products</Link></li>
            <li><Link href="/shop?collection=staples" className="hover:text-gold-soft">Ghee &amp; oils</Link></li>
            <li><Link href="/categories" className="hover:text-gold-soft">Categories</Link></li>
            <li><Link href="/subscription" className="hover:text-gold-soft">Subscriptions</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/50">Help</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/#faq" className="hover:text-gold-soft">FAQs</Link></li>
            <li><Link href="/#reviews" className="hover:text-gold-soft">Reviews</Link></li>
            <li><Link href="/contact" className="hover:text-gold-soft">Contact</Link></li>
            <li><Link href="/account" className="hover:text-gold-soft">Account</Link></li>
            <li><Link href="/about" className="hover:text-gold-soft">About the farm</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/50">The farm</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {contacts.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>Hours: {businessConfig.hours}</li>
            {businessConfig.instagram ? (
              <li>
                <a href={businessConfig.instagram} target="_blank" rel="noreferrer" className="hover:text-gold-soft">
                  Instagram
                </a>
              </li>
            ) : null}
          </ul>
          <Link href="/admin" className="mt-5 inline-block text-sm text-cream/50 hover:text-gold-soft">
            Farm desk →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-cream/45 sm:flex-row sm:justify-between">
          <p>© 2026 {businessConfig.name}</p>
          <p>Claims limited to what is on the packaging.</p>
        </div>
      </div>
    </footer>
  );
}
