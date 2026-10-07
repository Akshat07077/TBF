import { Logo } from "@/components/ui/Logo";
import { businessConfig, defaultWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import Link from "next/link";

export function Footer() {
  const phone = businessConfig.phone || businessConfig.placeholders.phone;
  const email = businessConfig.email || businessConfig.placeholders.email;
  const address = businessConfig.address || businessConfig.placeholders.address;

  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="shell grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">{businessConfig.tagline}</p>
          <p className="mt-2 text-sm text-cream/50">{businessConfig.supportLine}</p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/50">Visit</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-gold-soft">Shop</Link></li>
            <li><Link href="/categories" className="hover:text-gold-soft">Categories</Link></li>
            <li><Link href="/subscription" className="hover:text-gold-soft">Subscriptions</Link></li>
            <li><Link href="/about" className="hover:text-gold-soft">About</Link></li>
            <li><Link href="/contact" className="hover:text-gold-soft">Contact</Link></li>
            <li><Link href="/account" className="hover:text-gold-soft">Account</Link></li>
            <li><Link href="/admin" className="hover:text-gold-soft">Farm desk</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-cream/50">The farm</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>{phone}</li>
            <li>{email}</li>
            <li>{address}</li>
            <li>Hours: {businessConfig.hours}</li>
          </ul>
          <a href={whatsappHref(defaultWhatsappMessage)} target="_blank" rel="noreferrer" className="mt-5 inline-flex h-11 items-center bg-cream px-4 text-sm text-ink">
            Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-cream/45 sm:flex-row sm:justify-between">
          <p>© 2026 {businessConfig.name}</p>
          <p>Demonstration storefront. Replace contact details, catalog figures, and photographs with the farm’s own.</p>
        </div>
      </div>
    </footer>
  );
}
