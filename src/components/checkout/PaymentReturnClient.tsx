"use client";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/Providers";
import type { PlacedOrder } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";

function PaymentReturnInner() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id") ?? "";
  const { saveOrder, clear } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!orderId) {
      setChecking(false);
      setError("Missing order reference.");
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/payments/cashfree/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId }),
        });
        const data = (await res.json()) as {
          paid?: boolean;
          pending?: boolean;
          order?: PlacedOrder;
          error?: string;
          status?: string;
        };
        if (cancelled) return;
        if (!res.ok) throw new Error(data.error || "Verification failed");
        if (data.paid && data.order) {
          saveOrder(data.order);
          clear();
          router.replace("/order-confirmation");
          return;
        }
        if (data.pending) {
          setError(
            "Payment is still processing. Refresh this page in a moment, or check your orders shortly.",
          );
          return;
        }
        setError(
          data.status
            ? `Payment was not completed (${data.status}). Your cart is still available.`
            : "Payment was not completed. You can try again from checkout.",
        );
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not verify payment.");
        }
      } finally {
        if (!cancelled) setChecking(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [orderId, router, saveOrder, clear]);

  return (
    <div className="py-16">
      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Payment</p>
      <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]">
        {checking ? "Confirming payment…" : "Payment update"}
      </h1>
      {checking ? (
        <p className="mt-4 max-w-md text-muted">
          Hang tight while we confirm your Cashfree payment for order {orderId}.
        </p>
      ) : (
        <>
          {error ? <p className="mt-4 max-w-lg text-clay">{error}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/checkout">Back to checkout</Button>
            <Button href="/shop" variant="secondary">
              Continue shopping
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export function PaymentReturnClient() {
  return (
    <Suspense fallback={
      <div className="py-16">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Payment</p>
        <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]">Confirming payment…</h1>
        <p className="mt-4 max-w-md text-muted">Hang tight while we confirm your payment.</p>
      </div>
    }>
      <PaymentReturnInner />
    </Suspense>
  );
}
