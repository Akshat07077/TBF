import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const height = compact ? 48 : 56;
  // width derived from the SVG's 705:591 aspect ratio
  const width = Math.round((height * 705) / 591);

  return (
    <Link href="/" aria-label="Three Brothers Farm, home" className="inline-flex shrink-0 items-center">
      <Image
        src="/images/logo.svg"
        alt="Three Brothers Farm"
        width={width}
        height={height}
        priority
        className={tone === "light" ? "brightness-0 invert" : ""}
        style={{ width: "auto", height: `${height}px` }}
      />
    </Link>
  );
}
