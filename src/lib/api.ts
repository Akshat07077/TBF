import { NextResponse } from "next/server";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function unauthorized(message = "Unauthorized") {
  return fail(message, 401);
}

export function mapOrderStatusLabel(status: string) {
  const map: Record<string, string> = {
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    PACKED: "Packed",
    OUT_FOR_DELIVERY: "Out for Delivery",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  return map[status] ?? status;
}

export function mapOrderStatusDb(status: string) {
  const map: Record<string, string> = {
    Pending: "PENDING",
    Confirmed: "CONFIRMED",
    Packed: "PACKED",
    "Out for Delivery": "OUT_FOR_DELIVERY",
    Delivered: "DELIVERED",
    Cancelled: "CANCELLED",
  };
  return map[status] ?? "PENDING";
}

export function mapSubStatusLabel(status: string) {
  if (status === "PAUSED") return "Paused";
  if (status === "CANCELLED") return "Cancelled";
  return "Active";
}

export function mapSubStatusDb(status: string) {
  if (status === "Paused") return "PAUSED";
  if (status === "Cancelled") return "CANCELLED";
  return "ACTIVE";
}

export function mapCouponLabel(status: string) {
  return status === "PAUSED" ? "Paused" : "Active";
}

export function mapCouponDb(status: string) {
  return status === "Paused" ? "PAUSED" : "ACTIVE";
}

export function mapPaymentLabel(payment: string) {
  if (payment === "UPI") return "UPI";
  if (payment === "CARD") return "Card";
  if (payment === "ONLINE") return "Online (Cashfree)";
  return "Cash on Delivery";
}

export function mapFrequencyLabel(freq: string) {
  if (freq === "DAILY") return "Daily";
  if (freq === "WEEKLY") return "Weekly";
  return "Monthly";
}

export function toDbMode(mode?: string) {
  return mode === "subscribe" ? "SUBSCRIBE" : "ONCE";
}

export function toUiMode(mode: string) {
  return mode === "SUBSCRIBE" ? "subscribe" : "once";
}

export function toDbFrequency(freq?: string | null) {
  if (!freq) return null;
  const v = freq.toLowerCase();
  if (v === "daily") return "DAILY" as const;
  if (v === "weekly") return "WEEKLY" as const;
  if (v === "monthly") return "MONTHLY" as const;
  return null;
}

export function toUiFrequency(freq?: string | null) {
  if (!freq) return undefined;
  return freq.toLowerCase() as "daily" | "weekly" | "monthly";
}
