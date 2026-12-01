"use client";

import { formatINR } from "@/lib/format";
import {
  CheckCircle,
  Circle,
  Clock,
  Loader,
  Mail,
  Package,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

/* ─── Types ─────────────────────────────────────────────────────────────────── */
type TrackOrder = {
  id: string;
  createdAt: string;
  status: string;
  statusLabel: string;
  estimatedDelivery: string | null;
  customerName: string;
  addressLine: string;
  area: string;
  city: string;
  pincode: string;
  slotLabel: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: Array<{ name: string; unit: string; quantity: number; price: number }>;
};

/* ─── Status timeline config ─────────────────────────────────────────────────── */
const STEPS = [
  { key: "CONFIRMED",        label: "Confirmed"       },
  { key: "PACKED",           label: "Packed"          },
  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
  { key: "DELIVERED",        label: "Delivered"       },
];

const STEP_KEYS = STEPS.map((s) => s.key);

function stepIndex(status: string) {
  const idx = STEP_KEYS.indexOf(status);
  return idx === -1 ? (status === "PENDING" ? -1 : 3) : idx;
}

function StatusIcon({ status }: { status: string }) {
  if (status === "DELIVERED")        return <CheckCircle size={18} className="text-green" />;
  if (status === "CANCELLED")        return <XCircle     size={18} className="text-clay"  />;
  if (status === "OUT_FOR_DELIVERY") return <Truck       size={18} className="text-gold"  />;
  if (status === "PACKED")           return <Package     size={18} className="text-gold"  />;
  return <Clock size={18} className="text-muted" />;
}

/* ─── Single order card ──────────────────────────────────────────────────────── */
function OrderCard({ order }: { order: TrackOrder }) {
  const [expanded, setExpanded] = useState(false);
  const current = stepIndex(order.status);
  const cancelled = order.status === "CANCELLED";

  return (
    <div className="rounded-2xl border border-line bg-white shadow-[0_6px_24px_-16px_rgba(28,25,21,0.22)]">
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-ink">{order.id}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                cancelled
                  ? "bg-clay/10 text-clay"
                  : order.status === "DELIVERED"
                  ? "bg-green/10 text-green"
                  : "bg-gold/15 text-[#8a5a1c]"
              }`}
            >
              {order.statusLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              day: "numeric", month: "long", year: "numeric",
            })}
            {" · "}
            {order.items.length} item{order.items.length !== 1 ? "s" : ""}
            {" · "}
            {formatINR(order.total)}
          </p>
          {order.estimatedDelivery && !cancelled && (
            <p className="mt-1 text-xs text-green">
              Est. delivery: {order.estimatedDelivery}
            </p>
          )}
        </div>
        <StatusIcon status={order.status} />
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-line px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
          {/* Progress timeline */}
          {!cancelled && (
            <div className="mb-5">
              <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-muted">Order progress</p>
              <div className="flex items-center gap-0">
                {STEPS.map((step, i) => {
                  const done   = i <= current;
                  const active = i === current;
                  return (
                    <div key={step.key} className="flex flex-1 flex-col items-center">
                      <div className="flex w-full items-center">
                        {i > 0 && (
                          <div className={`h-0.5 flex-1 ${i <= current ? "bg-green" : "bg-line"}`} />
                        )}
                        <div
                          className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                            done
                              ? "border-green bg-green"
                              : "border-line bg-white"
                          } ${active ? "ring-2 ring-green/30 ring-offset-1" : ""}`}
                        >
                          {done ? (
                            <CheckCircle size={14} className="text-white" />
                          ) : (
                            <Circle size={14} className="text-line" />
                          )}
                        </div>
                        {i < STEPS.length - 1 && (
                          <div className={`h-0.5 flex-1 ${i < current ? "bg-green" : "bg-line"}`} />
                        )}
                      </div>
                      <p className={`mt-1.5 text-center text-[10px] leading-tight ${done ? "font-medium text-ink" : "text-muted"}`}>
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Items */}
          <div className="mb-4">
            <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-muted">Items</p>
            <ul className="space-y-2">
              {order.items.map((item, i) => (
                <li key={i} className="flex items-center justify-between text-sm">
                  <span className="text-ink">
                    {item.name}
                    <span className="ml-1.5 text-muted">× {item.quantity}</span>
                    <span className="ml-1.5 text-xs text-muted">{item.unit}</span>
                  </span>
                  <span className="tabular-nums text-ink">{formatINR(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Totals */}
          <dl className="space-y-1.5 border-t border-line pt-3 text-sm">
            <div className="flex justify-between text-muted">
              <dt>Subtotal</dt><dd className="tabular-nums">{formatINR(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>Delivery</dt>
              <dd className="tabular-nums">{order.deliveryFee === 0 ? "Free" : formatINR(order.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between pt-1 font-medium text-ink">
              <dt>Total</dt><dd className="tabular-nums">{formatINR(order.total)}</dd>
            </div>
          </dl>

          {/* Delivery address */}
          <div className="mt-4 rounded-xl bg-paper px-4 py-3 text-sm text-muted">
            <p className="font-medium text-ink">{order.customerName}</p>
            <p>{order.addressLine}{order.area ? `, ${order.area}` : ""}</p>
            <p>{order.city} — {order.pincode}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Step 1: Email form ──────────────────────────────────────────────────────── */
function EmailStep({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [busy,  setBusy]  = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/track/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) { setError(data.error ?? "Could not send OTP."); return; }
      onSent(email.trim().toLowerCase());
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 max-w-md space-y-4">
      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">
          Email address used when ordering
        </span>
        <input
          type="email"
          autoFocus
          required
          className="field"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      {error && <p className="text-sm text-clay" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-green px-6 text-sm text-cream transition hover:bg-green-2 disabled:opacity-50"
      >
        {busy ? <Loader size={15} className="animate-spin" /> : <Mail size={15} />}
        {busy ? "Sending…" : "Send OTP →"}
      </button>
    </form>
  );
}

/* ─── Step 2: OTP form ──────────────────────────────────────────────────────── */
function OtpStep({
  email,
  onVerified,
  onBack,
}: {
  email: string;
  onVerified: (token: string) => void;
  onBack: () => void;
}) {
  const [code,  setCode]  = useState("");
  const [busy,  setBusy]  = useState(false);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/track/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: code.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) { setError(data.error ?? "Verification failed."); return; }
      onVerified(data.token);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    setResent(false);
    setError("");
    try {
      await fetch("/api/track/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setResent(true);
    } catch {
      setError("Could not resend. Try again.");
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 max-w-md space-y-4">
      <p className="text-sm text-muted">
        A 6-digit OTP was sent to <span className="font-medium text-ink">{email}</span>.
        It expires in 10 minutes.
      </p>
      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Enter OTP</span>
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          autoFocus
          required
          className="field tracking-[0.3em] text-lg"
          placeholder="••••••"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        />
      </label>
      {error  && <p className="text-sm text-clay" role="alert">{error}</p>}
      {resent && <p className="text-sm text-green">OTP resent successfully.</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy || code.length !== 6}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-green px-6 text-sm text-cream transition hover:bg-green-2 disabled:opacity-50"
        >
          {busy ? <Loader size={15} className="animate-spin" /> : null}
          {busy ? "Verifying…" : "Verify & view orders →"}
        </button>
        <button type="button" onClick={resend} className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
          Resend OTP
        </button>
        <button type="button" onClick={onBack} className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
          ← Change email
        </button>
      </div>
    </form>
  );
}

/* ─── Step 3: Orders list ────────────────────────────────────────────────────── */
function OrdersStep({ token, email }: { token: string; email: string }) {
  const [orders,  setOrders]  = useState<TrackOrder[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  // Fetch on mount
  useEffect(() => {
    fetch("/api/track/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data: { orders?: TrackOrder[]; error?: string }) => {
        if (data.orders) setOrders(data.orders);
        else setError(data.error ?? "Could not load orders.");
      })
      .catch(() => setError("Network error. Please try again."))
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="mt-12 flex items-center gap-3 text-muted">
        <Loader size={18} className="animate-spin" />
        Loading your orders…
      </div>
    );
  }

  if (error) {
    return <p className="mt-8 text-sm text-clay" role="alert">{error}</p>;
  }

  return (
    <div className="mt-8">
      <p className="mb-6 text-sm text-muted">
        Showing orders for <span className="font-medium text-ink">{email}</span>
      </p>
      {orders && orders.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white p-8 text-center">
          <ShoppingBag size={36} className="mx-auto text-line" />
          <p className="mt-4 font-display text-2xl text-ink">No orders found</p>
          <p className="mt-2 text-sm text-muted">We couldn't find any orders linked to this email.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders?.map((order) => (
            <li key={order.id}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Main view ──────────────────────────────────────────────────────────────── */
type Step = "email" | "otp" | "orders";

export function TrackOrderView() {
  const [step,  setStep]  = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  return (
    <div className="max-w-2xl">
      <p className="kicker">Order tracking</p>
      <h1 className="display mt-3 text-[clamp(2rem,5vw,3.4rem)]">Track my order</h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Enter the email address you used when placing your order. We'll send you a one-time code to verify your identity and show your order history.
      </p>

      {step === "email" && (
        <EmailStep
          onSent={(e) => { setEmail(e); setStep("otp"); }}
        />
      )}
      {step === "otp" && (
        <OtpStep
          email={email}
          onVerified={(t) => { setToken(t); setStep("orders"); }}
          onBack={() => setStep("email")}
        />
      )}
      {step === "orders" && (
        <OrdersStep token={token} email={email} />
      )}
    </div>
  );
}
