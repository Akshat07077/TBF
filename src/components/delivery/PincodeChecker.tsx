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
    <div className="rounded-xl border border-[#e8dfc8] bg-[#faf8f4] px-4 py-3.5 text-sm">
      {/* Header */}
      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#2a1a0e]">
        <MapPin size={13} className="text-[#c18a43] flex-shrink-0" aria-hidden />
        Check delivery to your pincode
      </p>

      {/* Input row */}
      <div className="mt-2.5 flex gap-2">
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
          placeholder="6-digit pincode"
          aria-label="Pincode"
          className="h-10 min-w-0 flex-1 rounded-lg border border-[#d6c9b0] bg-white px-3.5 text-[13px] text-ink outline-none transition focus:border-[#c18a43] focus:ring-2 focus:ring-[#c18a43]/15 placeholder:text-[#c4b8a8]"
        />
        <button
          type="button"
          onClick={() => void check()}
          disabled={loading || pincode.length !== 6}
          className="h-10 flex-shrink-0 rounded-lg bg-[#5c4f2a] px-4 text-[12px] font-bold text-cream transition hover:bg-[#3d3318] disabled:opacity-40"
          aria-label="Check delivery"
        >
          {loading ? <Loader size={13} className="animate-spin" aria-hidden /> : "Check"}
        </button>
      </div>

      {/* Validation error */}
      {error ? (
        <p className="mt-1.5 text-[11px] text-clay" role="alert">{error}</p>
      ) : null}

      {/* Result */}
      {result !== null ? (
        <div className="mt-2.5">
          {result.serviceable ? (
            <div className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2d7a4f]">
                <CheckCircle size={13} aria-hidden />
                Delivery available to {pincode}
              </p>
              <p className="pl-5 text-[11px] text-muted">
                {result.areaName} · {result.window}
              </p>
              <p className="pl-5 text-[11px] text-muted">
                Free delivery above ₹{businessConfig.freeDeliveryThreshold} · ₹{businessConfig.deliveryFee} otherwise
              </p>
            </div>
          ) : (
            <div className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-clay">
                <XCircle size={13} aria-hidden />
                Not yet available to {pincode}
              </p>
              <p className="pl-5 text-[11px] text-muted">
                We're expanding.{" "}
                <a href="/contact" className="underline underline-offset-2 hover:text-ink">Contact us</a>
                {" "}or try a nearby pincode.
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={clear}
            className="mt-1.5 pl-5 text-[11px] text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            Try another pincode
          </button>
        </div>
      ) : null}

      {/* Payment methods */}
      <p className="mt-3 border-t border-[#e8dfc8] pt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
        UPI · Card · Cash on delivery
      </p>
    </div>
  );
}
