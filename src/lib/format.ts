import { businessConfig } from "@/lib/businessConfig";
import type { CartLine, Frequency, Product } from "@/types";

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function lineId(input: {
  productId: string;
  mode: CartLine["mode"];
  frequency?: Frequency;
  deliveryDay?: string;
  sizeId?: string;
}) {
  return [input.productId, input.mode, input.frequency ?? "", input.deliveryDay ?? "", input.sizeId ?? "1l"].join("|");
}

export function frequencyLabel(frequency?: Frequency) {
  if (frequency === "daily") return "Every day";
  if (frequency === "weekly") return "Every week";
  if (frequency === "monthly") return "Every month";
  return "One-time";
}

export function cartMath(lines: Array<CartLine & { product: Product; lineTotal: number }>) {
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const delivery =
    subtotal === 0 || subtotal >= businessConfig.freeDeliveryThreshold
      ? 0
      : businessConfig.deliveryFee;
  const amountToFree = Math.max(0, businessConfig.freeDeliveryThreshold - subtotal);
  return { subtotal, delivery, total: subtotal + delivery, amountToFree };
}

export function nextOrderId() {
  return `TBF${Math.floor(1000 + Math.random() * 9000)}`;
}

export function todayLabel() {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}
