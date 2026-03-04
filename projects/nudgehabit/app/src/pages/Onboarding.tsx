import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import StepScore from "@/features/onboarding/StepScore";
import StepGraceDays from "@/features/onboarding/StepGraceDays";
import StepGarden from "@/features/onboarding/StepGarden";
import HabitSuggestions from "@/features/onboarding/HabitSuggestions";
import Button from "@/components/Button";
import { useHabitStore } from "@/stores/habitStore";
import { useSettingsStore } from "@/stores/settingsStore";
import type { HabitSchedule } from "@/types/habit";

const STEPS = ["score", "grace", "garden", "habits"] as const;
type Step = (typeof STEPS)[number];

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("score");
  const [selectedHabits, setSelectedHabits] = useState<
    { name: string; emoji: string; color: string }[]
  >([]);

  const addHabit = useHabitStore((s) => s.addHabit);
  const completeOnboarding = useSettingsStore((s) => s.completeOnboarding);

  const stepIndex = STEPS.indexOf(step);
  const isLast = step === "habits";

  function next() {
    if (isLast) {
      finishOnboarding();
    } else {
      const nextStep = STEPS[stepIndex + 1];
      if (nextStep) setStep(nextStep);
    }
  }

  function prev() {
    const prevStep = STEPS[stepIndex - 1];
    if (prevStep) setStep(prevStep);
  }

  async function finishOnboarding() {
    const defaultSchedule: HabitSchedule = { type: "daily" };
    for (let i = 0; i < selectedHabits.length; i++) {
      const h = selectedHabits[i]!;
      await addHabit({
        id: crypto.randomUUID(),
        name: h.name,
        emoji: h.emoji,
        color: h.color,
        schedule: defaultSchedule,
        createdAt: new Date().toISOString(),
        order: i,
      });
    }
    completeOnboarding();
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1.5">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                i <= stepIndex ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => {
            completeOnboarding();
            navigate("/dashboard");
          }}
          className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          Skip
        </button>
      </div>

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {step === "score" && <StepScore key="score" />}
          {step === "grace" && <StepGraceDays key="grace" />}
          {step === "garden" && <StepGarden key="garden" />}
          {step === "habits" && (
            <div key="habits" className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                Add your first habits
              </h2>
              <HabitSuggestions
                selectedHabits={selectedHabits}
                onSelect={setSelectedHabits}
              />
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-3 pt-4">
        {stepIndex > 0 && (
          <Button variant="secondary" onClick={prev} fullWidth>
            Back
          </Button>
        )}
        <Button onClick={next} fullWidth disabled={isLast && selectedHabits.length === 0}>
          {isLast ? "Start Tracking" : "Next"}
        </Button>
      </div>
    </div>
  );
}

export default Onboarding;
