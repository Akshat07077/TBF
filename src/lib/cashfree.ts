const API_VERSION = "2025-01-01";

function baseUrl() {
  const env = (process.env.CASHFREE_ENV || "sandbox").toLowerCase();
  return env === "production"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

function credentials() {
  const appId = process.env.CASHFREE_APP_ID;
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secret) {
    throw new Error("Cashfree is not configured. Add CASHFREE_APP_ID and CASHFREE_SECRET_KEY.");
  }
  return { appId, secret };
}

export function cashfreeMode(): "sandbox" | "production" {
  return (process.env.CASHFREE_ENV || "sandbox").toLowerCase() === "production"
    ? "production"
    : "sandbox";
}

export function appBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.APP_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

async function cfFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const { appId, secret } = credentials();
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "x-api-version": API_VERSION,
      "x-client-id": appId,
      "x-client-secret": secret,
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & {
    message?: string;
    code?: string;
  };
  if (!res.ok) {
    const message =
      typeof data === "object" && data && "message" in data && data.message
        ? String(data.message)
        : `Cashfree request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export type CashfreeCreateOrderResponse = {
  cf_order_id?: string | number;
  order_id: string;
  payment_session_id: string;
  order_status?: string;
};

export type CashfreeGetOrderResponse = {
  order_id: string;
  order_status: string;
  order_amount?: number;
  cf_order_id?: string | number;
};

export async function createCashfreeOrder(input: {
  orderId: string;
  amountInr: number;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
}) {
  const base = appBaseUrl();
  if (cashfreeMode() === "production" && !base.startsWith("https://")) {
    throw new Error(
      "Cashfree production needs NEXT_PUBLIC_APP_URL as an https URL (not localhost). Use your live domain or an https tunnel like ngrok.",
    );
  }

  const returnUrl = `${base}/checkout/payment-return?order_id={order_id}`;
  const notifyUrl = `${base}/api/payments/cashfree/webhook`;

  return cfFetch<CashfreeCreateOrderResponse>("/orders", {
    method: "POST",
    body: JSON.stringify({
      order_id: input.orderId,
      order_amount: Number(input.amountInr.toFixed(2)),
      order_currency: "INR",
      customer_details: {
        customer_id: input.customerId.slice(0, 50),
        customer_name: input.customerName.slice(0, 100),
        customer_phone: input.customerPhone,
        ...(input.customerEmail
          ? { customer_email: input.customerEmail }
          : {}),
      },
      order_meta: {
        return_url: returnUrl,
        notify_url: notifyUrl,
      },
      order_note: "Three Brothers Farms order",
    }),
  });
}

export async function getCashfreeOrder(orderId: string) {
  return cfFetch<CashfreeGetOrderResponse>(`/orders/${encodeURIComponent(orderId)}`);
}

export function isCashfreePaid(status: string) {
  return status.toUpperCase() === "PAID";
}
