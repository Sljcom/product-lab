import { useNavigate } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import clsx from "clsx";
import Button from "@/components/Button";
import { PRICING } from "@/lib/constants";
import { useState } from "react";

type Plan = "monthly" | "annual" | "lifetime";

const FEATURES_FREE = [
  "Up to 5 habits",
  "Consistency score",
  "Grace days",
  "Basic garden",
  "Offline mode",
];

const FEATURES_PRO = [
  "Unlimited habits",
  "Detailed analytics",
  "Custom garden themes",
  "Cloud sync across devices",
  "Priority support",
];

function Upgrade() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<Plan>("annual");

  function handleUpgrade() {
    // In production, this would redirect to Stripe Checkout
    alert("Stripe Checkout integration — coming soon! This would redirect to payment.");
  }

  return (
    <div className="px-4 py-6 space-y-6 max-w-lg mx-auto">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
          <Sparkles className="size-4" />
          NudgeHabit Pro
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Unlock the full garden
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          More habits, deeper insights, beautiful themes.
        </p>
      </div>

      {/* Plan Selection */}
      <div className="space-y-2">
        {(Object.entries(PRICING) as [Plan, typeof PRICING[Plan]][]).map(([key, plan]) => (
          <button
            key={key}
            onClick={() => setSelectedPlan(key)}
            className={clsx(
              "w-full flex items-center justify-between rounded-2xl p-4 transition-all border-2",
              selectedPlan === key
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800",
            )}
          >
            <div className="text-left">
              <p className="font-semibold text-gray-900 dark:text-white capitalize">{key}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {plan.label}
                {"savings" in plan && (
                  <span className="ml-2 text-green-600 dark:text-green-400 font-medium">
                    {plan.savings}
                  </span>
                )}
                {"note" in plan && (
                  <span className="ml-2 text-amber-600 dark:text-amber-400 font-medium">
                    {plan.note}
                  </span>
                )}
              </p>
            </div>
            <div
              className={clsx(
                "size-5 rounded-full border-2 flex items-center justify-center",
                selectedPlan === key
                  ? "border-green-500 bg-green-500"
                  : "border-gray-300 dark:border-gray-600",
              )}
            >
              {selectedPlan === key && <Check className="size-3 text-white" />}
            </div>
          </button>
        ))}
      </div>

      {/* Feature Comparison */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">Free</h3>
          {FEATURES_FREE.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Check className="size-4 text-gray-400 flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-green-600 dark:text-green-400">Pro</h3>
          {FEATURES_PRO.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-gray-900 dark:text-white">
              <Check className="size-4 text-green-500 flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>
      </div>

      <Button fullWidth size="lg" onClick={handleUpgrade}>
        Start Growing — {PRICING[selectedPlan].label}
      </Button>

      <button
        onClick={() => navigate(-1)}
        className="w-full text-center text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
      >
        Maybe later
      </button>
    </div>
  );
}

export default Upgrade;
