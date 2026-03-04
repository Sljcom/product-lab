import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { OnboardingHero } from "@/illustrations/OnboardingHero.tsx";
import { CurrencyStep } from "./CurrencyStep.tsx";
import { CategoryStep } from "./CategoryStep.tsx";
import { BudgetStep } from "./BudgetStep.tsx";
import { Logo } from "@/components/Logo.tsx";
import { useAppStore } from "@/stores/useAppStore.ts";
import { initCategories } from "@/db/categories.ts";
import { db } from "@/db/database.ts";
import type { Currency } from "@/types/app.ts";

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["food", "transport", "entertainment"]);
  const setCurrencyStore = useAppStore((s) => s.setCurrency);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  async function handleComplete(budgets?: Record<string, number>) {
    setCurrencyStore(currency);
    await initCategories(selectedCategories);
    // Apply custom budgets after categories are created in DB
    if (budgets) {
      for (const [id, budget] of Object.entries(budgets)) {
        await db.categories.update(id, { budget });
      }
    }
    completeOnboarding();
  }

  const steps = [
    <CurrencyStep key="currency" value={currency} onChange={setCurrency} />,
    <CategoryStep key="categories" selected={selectedCategories} onChange={setSelectedCategories} />,
    <BudgetStep key="budget" selectedCategories={selectedCategories} onComplete={handleComplete} />,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen items-center justify-center bg-surface-elevated p-4">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Logo className="mx-auto mb-6 justify-center" />
            {step === 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <OnboardingHero className="mx-auto mb-4 size-32" />
                <h1 className="font-heading text-2xl font-bold text-text-primary">
                  Welcome to CashPulse
                </h1>
                <p className="mt-2 text-sm text-text-secondary">
                  Set up in 30 seconds. Your data stays on your device.
                </p>
              </motion.div>
            )}
          </div>

          {/* Progress dots */}
          <div className="mb-6 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? "w-8 bg-primary-600" : i < step ? "w-2 bg-primary-400" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>

          <div className="rounded-[var(--radius-card)] bg-surface p-6 shadow-sm ring-1 ring-border">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {steps[step]}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between">
              {step > 0 ? (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  Back
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="text-sm font-medium text-text-muted hover:text-text-secondary"
                >
                  Skip
                </button>
              )}
              {step < 2 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className="rounded-[var(--radius-button)] bg-primary-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
                >
                  Continue
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
