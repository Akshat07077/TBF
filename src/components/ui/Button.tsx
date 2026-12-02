import { cn } from "@/lib/format";
import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-green text-cream hover:bg-green-2",
  secondary: "border border-gold/45 bg-gold-soft/50 text-ink hover:border-gold hover:bg-gold-soft",
  ghost: "text-ink hover:bg-paper-2",
  light: "bg-cream text-green hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-5 text-[15px]",
  sm: "h-9 px-3.5 text-sm",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-40";

export const Button = forwardRef<
  HTMLButtonElement,
  {
    variant?: Variant;
    size?: Size;
    className?: string;
    href?: string;
    children: React.ReactNode;
  } & React.ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ variant = "primary", size = "md", className, href, children, ...rest }, ref) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href) return <Link href={href} className={classes}>{children}</Link>;
  return (
    <button ref={ref} className={classes} {...rest}>
      {children}
    </button>
  );
});
