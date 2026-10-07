import { ConfirmationView } from "@/components/order/ConfirmationView";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Order confirmation" };

export default function OrderConfirmationPage() {
  return (
    <div className="shell py-10 md:py-16">
      <ConfirmationView />
    </div>
  );
}
