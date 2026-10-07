import { cn } from "@/lib/format";
import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  text,
  href,
  linkLabel,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "split";
  tone?: "dark" | "light";
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "split" && "sm:flex-row sm:items-end sm:justify-between")}>
      <div className="max-w-xl">
        {eyebrow ? (
          <p className={cn("text-[11px] uppercase tracking-[0.22em]", tone === "light" ? "text-gold-soft" : "text-gold")}>
            {eyebrow}
          </p>
        ) : null}
        <h2 className={cn("display mt-3 text-[clamp(2rem,4vw,3.4rem)]", tone === "light" ? "text-cream" : "text-ink")}>{title}</h2>
        {text ? <p className={cn("mt-4 text-base leading-relaxed", tone === "light" ? "text-cream/75" : "text-muted")}>{text}</p> : null}
      </div>
      {href && linkLabel ? (
        <Link href={href} className={cn("text-sm underline-offset-4 hover:underline", tone === "light" ? "text-cream" : "text-ink")}>
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
