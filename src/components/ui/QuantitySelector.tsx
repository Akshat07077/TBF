import { cn } from "@/lib/format";
import { Minus, Plus } from "lucide-react";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  label = "Quantity",
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label?: string;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#d6c9b0] bg-white">
      <button
        type="button"
        className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-[#f4ede0] hover:text-ink disabled:opacity-30"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
      >
        <Minus size={13} />
      </button>
      <span
        className={cn("min-w-[2rem] text-center text-[13px] font-semibold tabular-nums text-ink")}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-[#f4ede0] hover:text-ink"
        onClick={() => onChange(value + 1)}
        aria-label={`Increase ${label}`}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
