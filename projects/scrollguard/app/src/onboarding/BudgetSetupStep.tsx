import { useState } from "react";
import { CATEGORY_CONFIG } from "@/types";
import type { ContentCategory } from "@/types";
import { formatMinutes } from "@/lib/time-format";
import { Button } from "@/components/ui/Button";

const BUDGET_CATEGORIES: ContentCategory[] = [
  "social",
  "news",
  "entertainment",
  "shopping",
];

const PRESET_OPTIONS = [
  { label: "15m", value: 15 },
  { label: "30m", value: 30 },
  { label: "1h", value: 60 },
  { label: "2h", value: 120 },
  { label: "No limit", value: null },
] as const;

interface BudgetSetupStepProps {
  onComplete: (budgets: Record<ContentCategory, number | null>) => void;
  onSkip: () => void;
}

export function BudgetSetupStep({ onComplete, onSkip }: BudgetSetupStepProps) {
  const [budgets, setBudgets] = useState<Record<ContentCategory, number | null>>({
    social: 60,
    news: 30,
    entertainment: 90,
    work: null,
    learning: null,
    shopping: 30,
    other: null,
  });

  function setBudget(category: ContentCategory, value: number | null) {
    setBudgets((prev) => ({ ...prev, [category]: value }));
  }

  return (
    <div className="flex flex-col items-center">
      <span className="mb-4 text-4xl">⏱️</span>
      <h2 className="text-2xl font-bold text-gray-900">
        Set your content diet goals
      </h2>
      <p className="mt-2 text-sm text-gray-500">
        Choose daily time budgets for each category. You can change these anytime.
      </p>

      <div className="mt-8 w-full max-w-lg space-y-5">
        {BUDGET_CATEGORIES.map((category) => {
          const config = CATEGORY_CONFIG[category];
          const currentBudget = budgets[category];

          return (
            <div key={category} className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-lg">{config.icon}</span>
                <span className="font-medium text-gray-800">{config.label}</span>
                <span className="ml-auto text-sm font-semibold text-gray-600">
                  {currentBudget !== null ? formatMinutes(currentBudget) : "No limit"}
                </span>
              </div>
              <div className="flex gap-2">
                {PRESET_OPTIONS.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setBudget(category, option.value)}
                    className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                      currentBudget === option.value
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Button onClick={() => onComplete(budgets)} size="lg">
          Start Tracking
        </Button>
        <Button onClick={onSkip} variant="ghost" size="md">
          Skip budgets for now
        </Button>
      </div>
    </div>
  );
}
