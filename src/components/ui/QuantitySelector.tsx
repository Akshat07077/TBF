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
    <div className="inline-flex items-center border border-line bg-white">
      <button
        type="button"
        className="grid h-11 w-11 place-items-center text-ink hover:bg-paper"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label={`Decrease ${label}`}
      >
        <Minus size={16} />
      </button>
      <span className={cn("min-w-8 text-center text-sm tabular-nums")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="grid h-11 w-11 place-items-center text-ink hover:bg-paper"
        onClick={() => onChange(value + 1)}
        aria-label={`Increase ${label}`}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
