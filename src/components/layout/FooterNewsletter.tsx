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
      <p className="mt-3 rounded-xl border border-green/20 bg-green/5 px-3 py-2.5 text-[13px] text-green sm:mt-4 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm">
        Thanks — we will keep you posted on fresh batches.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
      <label className="relative hidden sm:block">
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
          className="h-10 w-full rounded-full border border-[#c4b49a] bg-cream/80 py-0 pl-10 pr-12 text-sm text-ink outline-none transition placeholder:text-muted/80 focus:border-green sm:h-11"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-green text-cream transition hover:bg-green-2 sm:h-8 sm:w-8"
          aria-label="Subscribe"
        >
          <ArrowRight size={14} />
        </button>
      </label>
    </form>
  );
}
