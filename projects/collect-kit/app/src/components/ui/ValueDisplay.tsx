import clsx from "clsx";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatCurrency } from "@/lib/format";

interface ValueDisplayProps {
  value: number;
  purchasePrice?: number | null;
  size?: "sm" | "md" | "lg";
}

export function ValueDisplay({ value, purchasePrice, size = "md" }: ValueDisplayProps) {
  const gain = purchasePrice != null ? value - purchasePrice : null;
  const gainPercent = purchasePrice != null && purchasePrice > 0 ? ((gain ?? 0) / purchasePrice) * 100 : null;

  return (
    <div className="flex items-center gap-2">
      <span
        className={clsx(
          "font-mono font-semibold text-amber",
          {
            "text-xs": size === "sm",
            "text-sm": size === "md",
            "text-lg": size === "lg",
          },
        )}
      >
        {formatCurrency(value)}
      </span>
      {gain != null && gainPercent != null && (
        <span
          className={clsx(
            "inline-flex items-center gap-0.5 font-mono text-xs",
            {
              "text-mint": gain > 0,
              "text-rose": gain < 0,
              "text-ash": gain === 0,
            },
          )}
        >
          {gain > 0 ? (
            <TrendingUp className="h-3 w-3" />
          ) : gain < 0 ? (
            <TrendingDown className="h-3 w-3" />
          ) : (
            <Minus className="h-3 w-3" />
          )}
          {gain > 0 ? "+" : ""}
          {gainPercent.toFixed(0)}%
        </span>
      )}
    </div>
  );
}
