"use client";

import { ArrowRight, Mail } from "lucide-react";
import { FormEvent, useState } from "react";

export function FooterNewsletter() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="mt-4 rounded-2xl border border-green/20 bg-green/5 px-4 py-3 text-sm text-green">
        Thanks — we will keep you posted on fresh batches and offers.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-2.5">
      <label className="relative block">
        <span className="sr-only">Phone</span>
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          placeholder="Enter your phone"
          className="h-11 w-full rounded-full border border-[#c4b49a] bg-cream/80 px-4 text-sm text-ink outline-none transition placeholder:text-muted/80 focus:border-green"
        />
      </label>
      <label className="relative block">
        <span className="sr-only">Email</span>
        <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          name="email"
          type="email"
          required
          placeholder="Enter your email"
          className="h-11 w-full rounded-full border border-[#c4b49a] bg-cream/80 py-0 pl-10 pr-12 text-sm text-ink outline-none transition placeholder:text-muted/80 focus:border-green"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-green text-cream transition hover:bg-green-2"
          aria-label="Subscribe"
        >
          <ArrowRight size={15} />
        </button>
      </label>
    </form>
  );
}
