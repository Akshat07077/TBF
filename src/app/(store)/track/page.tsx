import { TrackOrderView } from "@/components/track/TrackOrderView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track My Order — Three Brothers Farm",
  description: "Enter your email to receive an OTP and view your order status.",
};

export default function TrackPage() {
  return (
    <div className="shell py-10 md:py-16">
      <TrackOrderView />
    </div>
  );
}
