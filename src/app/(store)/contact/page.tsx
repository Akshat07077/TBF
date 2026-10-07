import { ContactDetails, ContactForm } from "@/components/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Three Brothers Farms by phone, WhatsApp, or email.",
};

export default function ContactPage() {
  return (
    <div className="shell grid gap-12 py-12 lg:grid-cols-2 lg:py-16">
      <ContactDetails />
      <div>
        <h2 className="font-display text-3xl tracking-[-0.03em]">Write to us</h2>
        <p className="mt-2 mb-6 text-sm text-muted">Use this for a product question. For a quick order, WhatsApp is on the left.</p>
        <ContactForm />
      </div>
    </div>
  );
}
