import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollTop } from "@/components/layout/ScrollTop";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { Suspense } from "react";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <a href="#main" className="skip-link">Skip to content</a>
      <Suspense fallback={<div className="h-[72px] border-b border-line bg-paper" />}>
        <Navbar />
      </Suspense>
      <div id="main" className="flex-1">{children}</div>
      <MarqueeStrip tone="ink" />
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
      <ScrollTop />
    </div>
  );
}
