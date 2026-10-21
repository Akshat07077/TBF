"use client";

import { Logo } from "@/components/ui/Logo";
import { ADMIN_ID, ADMIN_PASSWORD, ADMIN_SESSION_KEY } from "@/lib/adminAuth";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

export function AdminGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setAuthed(sessionStorage.getItem(ADMIN_SESSION_KEY) === "1");
    } catch {
      setAuthed(false);
    }
    setReady(true);
  }, []);

  function login(event: FormEvent) {
    event.preventDefault();
    if (id.trim() === ADMIN_ID && password === ADMIN_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } catch {
        // Private mode — keep in-memory auth for this view.
      }
      setAuthed(true);
      setError("");
    } else {
      setError("Wrong ID or password. Try again.");
    }
  }

  if (!ready) return <div className="min-h-full bg-paper" />;

  if (!authed) {
    return (
      <div className="grid min-h-full place-items-center bg-paper px-4 py-14">
        <div className="w-full max-w-md border border-line bg-cream p-6 shadow-[0_24px_60px_-32px_rgba(28,25,21,0.45)] sm:p-8">
          <Logo />
          <p className="mt-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold">
            <LockKeyhole size={13} /> Admin / CMS Login
          </p>
          <h1 className="display mt-3 text-4xl">Farm desk sign in</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">Sign in to manage products, orders and the rest of the desk.</p>

          <form onSubmit={login} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Admin ID</span>
              <input className="field" value={id} onChange={(e) => setId(e.target.value)} placeholder="admin" autoComplete="username" autoFocus required />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-muted">Password</span>
              <span className="relative block">
                <input className="field pr-11" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" required />
                <button type="button" className="absolute right-1 top-1 grid h-9 w-9 place-items-center text-muted hover:text-ink" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"}>
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>
            {error ? (
              <p className="border border-clay/30 bg-clay/10 px-3 py-2.5 text-sm text-clay" role="alert">{error}</p>
            ) : null}
            <button type="submit" className="h-12 w-full bg-green text-sm tracking-wide text-cream transition hover:bg-green-2">
              Login to admin →
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-muted">Demo gate for this browser session — you stay signed in until the tab closes.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function adminLogout() {
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // ignore
  }
  window.location.href = "/admin";
}
