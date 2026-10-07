import { businessConfig } from "@/lib/businessConfig";

export function DeliveryInfo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "text-sm text-muted" : "border border-line bg-cream px-4 py-4 text-sm"}>
      <p className="font-medium text-ink">Delivery</p>
      <p className="mt-1 leading-relaxed text-muted">
        Morning window {businessConfig.morningWindow}. Delivery is ₹{businessConfig.deliveryFee}, and free once the
        basket reaches ₹{businessConfig.freeDeliveryThreshold}.
      </p>
      <p className="mt-2 text-xs tracking-wide text-muted uppercase">UPI · Card · Cash on delivery</p>
    </div>
  );
}
