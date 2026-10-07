"use client";

import { Button } from "@/components/ui/Button";
import { businessConfig, defaultWhatsappMessage, whatsappHref } from "@/lib/businessConfig";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-line bg-white p-6">
        <h2 className="font-display text-3xl">Note received on this screen.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          This demonstration does not send email. When the store launches, this form can connect to the farm inbox.
        </p>
        <button type="button" className="mt-4 text-sm underline-offset-4 hover:underline" onClick={() => setSent(false)}>
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 border border-line bg-white p-6">
      <label className="text-sm">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Name</span>
        <input className="field" name="name" required autoComplete="name" />
      </label>
      <label className="text-sm">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Phone</span>
        <input className="field" name="phone" required inputMode="tel" autoComplete="tel" />
      </label>
      <label className="text-sm">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Message</span>
        <textarea className="field min-h-32 py-3" name="message" required />
      </label>
      <Button type="submit">Send note</Button>
    </form>
  );
}

export function ContactDetails() {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Contact</p>
      <h1 className="display mt-3 text-[clamp(2.6rem,5vw,4.4rem)]">Talk to the farm.</h1>
      <dl className="mt-8 space-y-4 text-sm">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Phone</dt>
          <dd className="mt-1">{businessConfig.phone || businessConfig.placeholders.phone}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">WhatsApp</dt>
          <dd className="mt-1">{businessConfig.whatsapp || businessConfig.placeholders.whatsapp}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Email</dt>
          <dd className="mt-1">{businessConfig.email || businessConfig.placeholders.email}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Address</dt>
          <dd className="mt-1">{businessConfig.address || businessConfig.placeholders.address}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Hours</dt>
          <dd className="mt-1">{businessConfig.hours}</dd>
          <dd className="text-muted">{businessConfig.hoursNote}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Instagram</dt>
          <dd className="mt-1">{businessConfig.instagram || businessConfig.placeholders.instagram}</dd>
        </div>
      </dl>
      <a href={whatsappHref(defaultWhatsappMessage)} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-12 items-center bg-green px-5 text-sm text-cream">
        Order on WhatsApp
      </a>
      <div className="relative mt-8 min-h-48 overflow-hidden border border-line bg-paper-2">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#d9cdb8 1px, transparent 1px), linear-gradient(90deg, #d9cdb8 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="relative p-6">
          <p className="font-display text-2xl">Map</p>
          <p className="mt-2 max-w-sm text-sm text-muted">A Google Map will sit here once the farm address is added. No placeholder pin is shown, so the demo does not point at the wrong place.</p>
        </div>
      </div>
    </div>
  );
}
