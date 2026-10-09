"use client";

import { useCart } from "@/components/providers/Providers";
import { defaultWhatsappMessage, whatsappHref } from "@/lib/businessConfig";

export function WhatsAppButton() {
  const { isOpen } = useCart();
  if (isOpen) return null;

  return (
    <a
      href={whatsappHref(defaultWhatsappMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-green text-cream shadow-[0_8px_24px_rgba(28,25,21,0.18)] ring-1 ring-white/25 transition-transform hover:-translate-y-0.5 hover:bg-green-2"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden fill="currentColor">
        <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.4 1.02-.4.12 0 .23 0 .33.01.3.01.44.03.64.5.24.57.82 1.99.89 2.14.07.14.12.32.02.51-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.13-.28.28-.12.54.16.27.72 1.18 1.54 1.91 1.06.94 1.95 1.24 2.23 1.38.28.13.44.11.6-.07.17-.19.7-.81.88-1.09.19-.27.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.46.21.53.32.07.12.07.68-.17 1.36z" />
      </svg>
    </a>
  );
}
