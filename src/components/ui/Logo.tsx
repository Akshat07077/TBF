import { cn } from "@/lib/format";
import Link from "next/link";

export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const ink = tone === "light" ? "text-cream" : "text-ink";
  return (
    <Link
      href="/"
      className={cn("inline-flex max-w-full items-center gap-2.5", ink)}
      aria-label="Three Brothers Farm, home"
      style={{ fontFamily: '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif' }}
    >
      <span className="flex h-5 shrink-0 items-end gap-[3px]" aria-hidden>
        <span className="block h-2.5 w-[3px] bg-current" />
        <span className="block h-4 w-[3px] bg-gold" />
        <span className="block h-3 w-[3px] bg-current" />
      </span>
      <span
        className={cn(
          "whitespace-nowrap leading-none tracking-[-0.01em]",
          compact ? "text-[18px] sm:text-[20px]" : "text-[20px] sm:text-[24px]",
        )}
      >
        Three Brothers Farm
      </span>
    </Link>
  );
}
