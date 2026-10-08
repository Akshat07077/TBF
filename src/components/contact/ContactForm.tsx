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
        <h2 className="font-display text-3xl">Thank you.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We have your note. The farm will reply on the contact details you left.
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
        {businessConfig.phone ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Phone</dt>
            <dd className="mt-1">{businessConfig.phone}</dd>
          </div>
        ) : null}
        {businessConfig.whatsapp ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">WhatsApp</dt>
            <dd className="mt-1">{businessConfig.whatsapp}</dd>
          </div>
        ) : null}
        {businessConfig.email ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Email</dt>
            <dd className="mt-1">{businessConfig.email}</dd>
          </div>
        ) : null}
        {businessConfig.address ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Address</dt>
            <dd className="mt-1">{businessConfig.address}</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Hours</dt>
          <dd className="mt-1">{businessConfig.hours}</dd>
        </div>
        {businessConfig.instagram ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Instagram</dt>
            <dd className="mt-1">
              <a href={businessConfig.instagram} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                Follow the farm
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
      <a href={whatsappHref(defaultWhatsappMessage)} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-12 items-center bg-green px-5 text-sm text-cream">
        Order on WhatsApp
      </a>
      <div className="relative mt-8 min-h-48 overflow-hidden border border-line bg-paper-2">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#d9cdb8 1px, transparent 1px), linear-gradient(90deg, #d9cdb8 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="relative p-6">
          <p className="font-display text-2xl">Map</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            {businessConfig.address || "The farm address will appear here, with a map, once it is added."}
          </p>
        </div>
      </div>
    </div>
  );
}
