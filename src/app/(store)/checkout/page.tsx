import { CheckoutView } from "@/components/checkout/CheckoutView";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="shell py-10 md:py-14">
      <CheckoutView />
    </div>
  );
}
