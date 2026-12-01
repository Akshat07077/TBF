"use client";

import { businessConfig } from "@/lib/businessConfig";
import { MapPin, CheckCircle, XCircle, Loader } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Result =
  | { serviceable: true; areaName: string; window: string }
  | { serviceable: false };

const STORAGE_KEY = "tbf_pincode_check";

function loadSaved(): { pincode: string; result: Result } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as { pincode: string; result: Result }) : null;
  } catch {
    return null;
  }
}

export function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Restore last checked pincode from localStorage
  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      setPincode(saved.pincode);
      setResult(saved.result);
    }
  }, []);

  async function check() {
    const pin = pincode.trim();
    if (!/^\d{6}$/.test(pin)) {
      setError("Enter a valid 6-digit pincode.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/delivery/check?pincode=${pin}`);
      const data = (await res.json()) as { serviceable?: boolean; areaName?: string; window?: string; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not check. Try again.");
        return;
      }
      const outcome: Result = data.serviceable
        ? { serviceable: true, areaName: data.areaName ?? "", window: data.window ?? "" }
        : { serviceable: false };
      setResult(outcome);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ pincode: pin, result: outcome }));
      } catch {
        // ignore storage errors
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") void check();
  }

  function clear() {
    setPincode("");
    setResult(null);
    setError("");
    localStorage.removeItem(STORAGE_KEY);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  return (
    <div className="border border-line bg-cream px-4 py-4 text-sm">
      {/* Header */}
      <p className="flex items-center gap-1.5 font-medium text-ink">
        <MapPin size={14} className="text-gold flex-shrink-0" aria-hidden />
        Check delivery to your pincode
      </p>

      {/* Input row */}
      <div className="mt-3 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
            if (result) setResult(null);
            setError("");
          }}
          onKeyDown={handleKey}
          placeholder="Enter 6-digit pincode"
          aria-label="Pincode"
          className="h-10 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-[13px] text-ink outline-none transition focus:border-green placeholder:text-muted"
        />
        <button
          type="button"
          onClick={() => void check()}
          disabled={loading || pincode.length !== 6}
          className="h-10 flex-shrink-0 rounded-full bg-ink px-4 text-[12px] font-medium text-cream transition hover:bg-ink/80 disabled:opacity-40"
          aria-label="Check delivery"
        >
          {loading ? <Loader size={14} className="animate-spin" aria-hidden /> : "Check"}
        </button>
      </div>

      {/* Validation error */}
      {error ? (
        <p className="mt-2 text-[12px] text-clay" role="alert">{error}</p>
      ) : null}

      {/* Result */}
      {result !== null ? (
        <div className="mt-3">
          {result.serviceable ? (
            <div className="flex flex-col gap-1">
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-green">
                <CheckCircle size={14} aria-hidden />
                We deliver to {pincode}!
              </p>
              <p className="text-[12px] text-muted">
                {result.areaName} · {result.window}
              </p>
              <p className="text-[12px] text-muted">
                Free delivery above ₹{businessConfig.freeDeliveryThreshold}, otherwise ₹{businessConfig.deliveryFee}.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-clay">
                <XCircle size={14} aria-hidden />
                Sorry, we don&apos;t deliver to {pincode} yet.
              </p>
              <p className="text-[12px] text-muted">
                We&apos;re expanding! Try a nearby pincode or{" "}
                <a href="/contact" className="underline underline-offset-2 hover:text-ink">
                  contact us
                </a>
                .
              </p>
            </div>
          )}
        </div>
      ) : null}

      {/* Change pincode link */}
      {result !== null ? (
        <button
          type="button"
          onClick={clear}
          className="mt-2 text-[11px] text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Check a different pincode
        </button>
      ) : null}

      {/* Payment methods */}
      <p className="mt-3 text-[11px] uppercase tracking-wide text-muted">
        UPI · Card · Cash on delivery
      </p>
    </div>
  );
}
