import { cn } from "@/lib/format";

const tones = {
  green: "bg-[#e5efe9] text-green",
  gold: "bg-gold-soft text-[#6d5224]",
  clay: "bg-[#f6e6e0] text-clay",
  muted: "bg-paper-2 text-muted",
  ink: "bg-ink text-cream",
};

export function Badge({
  children,
  tone = "muted",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center rounded-sm px-2 py-1 text-[11px] font-medium tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}
