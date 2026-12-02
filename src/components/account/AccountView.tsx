"use client";

import { useCart } from "@/components/providers/Providers";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/format";
import { FormEvent, useEffect, useState } from "react";

type Tab = "Overview" | "Orders" | "Subscriptions" | "Addresses" | "Profile";

type SessionUser = { id: string; email: string; name: string; role: string };

type AccountSub = {
  id: string;
  name: string;
  unit: string;
  frequency: string;
  next: string;
  qty: number;
  status: "Active" | "Paused";
};

const tabs: Tab[] = ["Overview", "Orders", "Subscriptions", "Addresses", "Profile"];

export function AccountView() {
  const { pastOrders, lastOrder } = useCart();
  const [tab, setTab] = useState<Tab>("Overview");
  const [subs, setSubs] = useState<AccountSub[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [skipped, setSkipped] = useState<string | null>(null);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const orders = pastOrders.length > 0 ? pastOrders : lastOrder ? [lastOrder] : [];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = (await res.json()) as { user: SessionUser | null };
        if (!cancelled) setUser(data.user);
      } catch {
        if (!cancelled) setUser(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    const form = new FormData(event.currentTarget);
    const payload =
      authMode === "login"
        ? {
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
          }
        : {
            name: String(form.get("name") ?? ""),
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
            phone: String(form.get("phone") ?? "") || undefined,
          };
    try {
      const res = await fetch(authMode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { user?: SessionUser; error?: string };
      if (!res.ok || !data.user) {
        setAuthError(data.error || "Could not sign in");
        return;
      }
      setUser(data.user);
      const ordersRes = await fetch("/api/orders", { cache: "no-store" });
      if (ordersRes.ok) {
        // Cart provider keeps its own orders; reload keeps session carts linked.
        window.location.reload();
      }
    } catch {
      setAuthError("Could not reach the server.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.reload();
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Account</p>
      <h1 className="display mt-3 text-4xl md:text-5xl">Your home account</h1>

      {/* ── NOT LOGGED IN: show only the auth form ─────────────────── */}
      {!user ? (
        <div className="mt-8 max-w-md">
          <p className="text-sm text-muted">
            Sign in to view your orders, subscriptions, and saved addresses.
            Guest checkout works without an account.
          </p>

          <div className="mt-6 flex gap-4 border-b border-line pb-1 text-sm">
            <button
              type="button"
              className={`pb-2 ${authMode === "login" ? "border-b-2 border-ink font-medium text-ink" : "text-muted"}`}
              onClick={() => { setAuthMode("login"); setAuthError(""); }}
            >
              Sign in
            </button>
            <button
              type="button"
              className={`pb-2 ${authMode === "register" ? "border-b-2 border-ink font-medium text-ink" : "text-muted"}`}
              onClick={() => { setAuthMode("register"); setAuthError(""); }}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submitAuth} className="mt-5 grid gap-3">
            {authMode === "register" && (
              <>
                <input className="field" name="name" placeholder="Full name" required />
                <input className="field" name="phone" placeholder="Phone (optional)" />
              </>
            )}
            <input className="field" name="email" type="email" placeholder="Email address" required />
            <input className="field" name="password" type="password" placeholder="Password" minLength={6} required />
            {authError && <p className="text-sm text-clay">{authError}</p>}
            <Button type="submit" disabled={authBusy}>
              {authBusy ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"}
            </Button>
          </form>
        </div>
      ) : (
        /* ── LOGGED IN: show full account ─────────────────────────── */
        <>
          <p className="mt-2 text-sm text-muted">
            Signed in as <span className="font-medium text-ink">{user.name}</span> · {user.email}
          </p>

          <div className="mt-8 flex gap-1 overflow-x-auto border-b border-line" role="tablist">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={tab === item}
                className={`shrink-0 px-4 py-3 text-sm ${tab === item ? "border-b-2 border-ink text-ink" : "text-muted"}`}
                onClick={() => setTab(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {tab === "Overview" ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <article className="border border-line bg-white p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Orders</p>
                <p className="mt-2 font-display text-4xl">{orders.length}</p>
              </article>
              <article className="border border-line bg-white p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Subscriptions</p>
                <p className="mt-2 font-display text-4xl">{subs.filter((item) => item.status === "Active").length}</p>
              </article>
              <article className="border border-line bg-white p-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Status</p>
                <p className="mt-2 font-display text-3xl">Signed in</p>
              </article>
            </div>
          ) : null}

          {tab === "Orders" ? (
            <section className="mt-8">
              {orders.length === 0 ? (
                <p className="text-sm text-muted">No orders yet. A placed order will appear here.</p>
              ) : (
                <ul className="divide-y divide-line border border-line bg-white">
                  {orders.map((order) => (
                    <li key={order.id} className="px-4 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium">{order.id}</p>
                        <Badge tone="green">Confirmed</Badge>
                      </div>
                      <p className="mt-2 text-sm">{order.lines.map((line) => line.name).join(", ")}</p>
                      <p className="mt-1 text-sm text-muted">{order.slotLabel}</p>
                      <p className="mt-2 text-sm tabular-nums">{formatINR(order.total)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {tab === "Subscriptions" ? (
            <section className="mt-8">
              {subs.length === 0 ? (
                <p className="text-sm text-muted">No active subscriptions yet. Add one from a product page or the subscription builder.</p>
              ) : (
                <ul className="divide-y divide-line border border-line bg-white">
                  {subs.map((sub) => (
                    <li key={sub.id} className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-medium">{sub.name}</p>
                        <p className="text-sm text-muted">
                          {sub.unit} · {sub.qty} · {sub.frequency}
                        </p>
                        <p className="text-sm text-muted">Next delivery: {skipped === sub.id ? "Skipped" : sub.next}</p>
                        {editing === sub.id ? (
                          <label className="mt-3 block text-sm">
                            Quantity
                            <input
                              className="field mt-1 max-w-24"
                              type="number"
                              min={1}
                              value={sub.qty}
                              onChange={(event) =>
                                setSubs((current) =>
                                  current.map((item) =>
                                    item.id === sub.id ? { ...item, qty: Math.max(1, Number(event.target.value) || 1) } : item,
                                  ),
                                )
                              }
                            />
                          </label>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge tone={sub.status === "Active" ? "green" : "gold"}>{sub.status}</Badge>
                        <Button href="/subscription" variant="ghost" size="sm">Manage</Button>
                        <button
                          type="button"
                          className="text-sm underline-offset-4 hover:underline"
                          onClick={() =>
                            setSubs((current) =>
                              current.map((item) =>
                                item.id === sub.id ? { ...item, status: item.status === "Active" ? "Paused" : "Active" } : item,
                              ),
                            )
                          }
                        >
                          {sub.status === "Active" ? "Pause" : "Resume"}
                        </button>
                        <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setSkipped(sub.id)}>Skip</button>
                        <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setEditing(editing === sub.id ? null : sub.id)}>Edit</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {tab === "Addresses" ? (
            <section className="mt-8 border border-line bg-white p-5">
              {lastOrder ? (
                <>
                  <p className="font-medium">{lastOrder.customerName}</p>
                  <p className="mt-2 text-sm text-muted">
                    {lastOrder.addressLine}{lastOrder.area ? `, ${lastOrder.area}` : ""}, {lastOrder.city} {lastOrder.pincode}
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted">Addresses from checkout will be kept here.</p>
              )}
            </section>
          ) : null}

          {tab === "Profile" ? (
            <section className="mt-8 border border-line bg-white p-5">
              <div className="space-y-3">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted">{user.email}</p>
                <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={logout}>
                  Sign out
                </button>
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
