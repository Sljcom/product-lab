"use client";

import { useState, useMemo } from "react";
import { StrategyComparison } from "@/features/strategies/strategy-comparison";
import { Slider } from "@/components/ui/slider";
import { compareStrategies } from "@/lib/calculations/engine";
import { formatCurrency } from "@/lib/utils";
import { MAX_EXTRA_PAYMENT } from "@/lib/constants";
import type { Debt } from "@/types/debt";
import type { UserProfile } from "@/types/user";

interface StrategiesClientProps {
  debts: Debt[];
  profile: UserProfile | null;
}

export function StrategiesClient({ debts, profile }: StrategiesClientProps) {
  const [extraPayment, setExtraPayment] = useState(profile?.extra_payment ?? 0);

  const calcDebts = useMemo(
    () =>
      debts
        .filter((d) => d.current_balance > 0)
        .map((d) => ({
          id: d.id,
          name: d.name,
          balance: d.current_balance,
          apr: d.apr,
          minimumPayment: d.minimum_payment,
          priorityOrder: d.priority_order,
        })),
    [debts]
  );

  const comparison = useMemo(
    () => compareStrategies(calcDebts, extraPayment),
    [calcDebts, extraPayment]
  );

  if (debts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">No debts to compare</h1>
        <p className="mt-2 text-gray-500">Add some debts first to see strategy comparisons.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Strategy Comparison</h1>
        <p className="text-sm text-gray-500">
          See how different strategies affect your payoff timeline and interest.
        </p>
      </div>

      <Slider
        label="Extra Monthly Payment"
        value={extraPayment}
        onChange={setExtraPayment}
        min={0}
        max={MAX_EXTRA_PAYMENT}
        step={25}
        formatValue={(v) => formatCurrency(v)}
      />

      <StrategyComparison
        snowball={comparison.snowball}
        avalanche={comparison.avalanche}
      />
    </div>
  );
}
