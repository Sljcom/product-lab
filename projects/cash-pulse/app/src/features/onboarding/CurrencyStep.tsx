import clsx from "clsx";
import { CURRENCIES } from "@/lib/constants.ts";
import type { Currency } from "@/types/app.ts";

interface CurrencyStepProps {
  value: Currency;
  onChange: (currency: Currency) => void;
}

export function CurrencyStep({ value, onChange }: CurrencyStepProps) {
  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-text-primary">Choose your currency</h2>
      <p className="mt-1 text-sm text-text-secondary">You can change this later in settings.</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {CURRENCIES.map((c) => (
          <button
            key={c.code}
            onClick={() => onChange(c.code)}
            className={clsx(
              "flex items-center gap-3 rounded-[var(--radius-input)] border px-3 py-3 text-left transition-colors",
              value === c.code
                ? "border-primary-600 bg-primary-50 text-primary-600"
                : "border-border text-text-secondary hover:bg-surface-hover",
            )}
          >
            <span className="font-mono text-lg font-medium">{c.symbol}</span>
            <div className="min-w-0">
              <div className="text-sm font-medium">{c.code}</div>
              <div className="truncate text-xs text-text-muted">{c.name}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
