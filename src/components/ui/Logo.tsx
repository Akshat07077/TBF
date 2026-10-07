import { cn } from "@/lib/format";
import Link from "next/link";

export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const ink = tone === "light" ? "text-cream" : "text-ink";
  const sub = tone === "light" ? "text-cream/60" : "text-muted";
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", ink)} aria-label="Three Brothers Farms, home">
      <span className="flex h-5 items-end gap-[3px]" aria-hidden>
        <span className="block h-2.5 w-[3px] bg-current" />
        <span className="block h-4 w-[3px] bg-gold" />
        <span className="block h-3 w-[3px] bg-current" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.05rem] tracking-[-0.03em] sm:text-[1.15rem]">Three Brothers</span>
        {compact ? null : <span className={cn("mt-1 block text-[10px] tracking-[0.22em] uppercase", sub)}>Farms</span>}
      </span>
    </Link>
  );
}
