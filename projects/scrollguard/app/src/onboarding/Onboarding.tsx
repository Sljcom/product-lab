import { useState } from "react";
import clsx from "clsx";
import { CATEGORIES, CATEGORY_CONFIG, createDefaultSettings } from "@/types";
import type { ContentCategory, UserSettings } from "@/types";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import { formatMinutes } from "@/lib/time-format";

type Step = "welcome" | "privacy" | "budgets" | "ready";
const STEPS: Step[] = ["welcome", "privacy", "budgets", "ready"];

export function Onboarding() {
  const [step, setStep] = useState<Step>("welcome");
  const [budgets, setBudgets] = useState<Record<ContentCategory, number | null>>(
    createDefaultSettings().budgets
  );

  const currentIndex = STEPS.indexOf(step);

  function next() {
    const nextIndex = currentIndex + 1;
    if (nextIndex < STEPS.length) {
      const nextStep = STEPS[nextIndex];
      if (nextStep) setStep(nextStep);
    }
  }

  async function finish() {
    const settings: UserSettings = {
      ...createDefaultSettings(),
      budgets,
    };
    await chrome.storage.local.set({
      [STORAGE_KEYS.settings]: settings,
      [STORAGE_KEYS.onboarded]: true,
    });
    window.close();
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-6 flex justify-center gap-2">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={clsx("h-1.5 w-12 rounded-full transition-colors", {
                "bg-blue-600": i <= currentIndex,
                "bg-gray-200": i > currentIndex,
              })}
            />
          ))}
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          {step === "welcome" && <WelcomeStep onNext={next} />}
          {step === "privacy" && <PrivacyStep onNext={next} />}
          {step === "budgets" && (
            <BudgetsStep budgets={budgets} onChange={setBudgets} onNext={next} />
          )}
          {step === "ready" && <ReadyStep onFinish={finish} />}
        </div>
      </div>
    </div>
  );
}

interface StepProps {
  onNext: () => void;
}

function WelcomeStep({ onNext }: StepProps) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
        🛡️
      </div>
      <h1 className="text-2xl font-bold text-gray-900">
        Welcome to ScrollGuard
      </h1>
      <p className="mt-3 text-gray-600">
        A fitness tracker for your attention. ScrollGuard silently tracks how
        you spend your browsing time and shows you a beautiful content diet
        dashboard.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        No account needed. All data stays on your device.
      </p>
      <button
        onClick={onNext}
        className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
      >
        Get Started
      </button>
    </div>
  );
}

function PrivacyStep({ onNext }: StepProps) {
  const items = [
    {
      icon: "🔒",
      title: "100% Local",
      desc: "All browsing data is stored on your device. Nothing is ever sent to any server.",
    },
    {
      icon: "👤",
      title: "No Account Required",
      desc: "Use ScrollGuard completely anonymously. No email, no login.",
    },
    {
      icon: "🚫",
      title: "No Tracking",
      desc: "No analytics, no telemetry, no error reporting. We literally cannot see your data.",
    },
    {
      icon: "🗑️",
      title: "Full Control",
      desc: "Export or delete all your data anytime with one click.",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900">
        Your data stays private
      </h2>
      <p className="mt-2 text-sm text-gray-600">
        ScrollGuard is privacy-first by design.
      </p>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.title} className="flex gap-3">
            <span className="text-xl">{item.icon}</span>
            <div>
              <p className="text-sm font-medium text-gray-800">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onNext}
        className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
      >
        Continue
      </button>
    </div>
  );
}

interface BudgetsStepProps {
  budgets: Record<ContentCategory, number | null>;
  onChange: (budgets: Record<ContentCategory, number | null>) => void;
  onNext: () => void;
}

function BudgetsStep({ budgets, onChange, onNext }: BudgetsStepProps) {
  const editableCategories = CATEGORIES.filter(
    (c) => c !== "work" && c !== "learning" && c !== "other"
  );

  function toggleBudget(category: ContentCategory) {
    onChange({
      ...budgets,
      [category]: budgets[category] === null ? 60 : null,
    });
  }

  function setBudgetValue(category: ContentCategory, value: number) {
    onChange({ ...budgets, [category]: value });
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900">
        Set your content budgets
      </h2>
      <p className="mt-2 text-sm text-gray-600">
        Optional: Set daily time limits for categories you want to manage.
        You will get gentle nudges, never hard blocks.
      </p>

      <div className="mt-5 space-y-3">
        {editableCategories.map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const budget = budgets[cat];
          const isEnabled = budget !== null;

          return (
            <div key={cat} className="rounded-lg border border-gray-100 p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span>{config.icon}</span>
                  <span className="text-sm font-medium text-gray-700">
                    {config.label}
                  </span>
                </div>
                <button
                  onClick={() => toggleBudget(cat)}
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    isEnabled
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-500"
                  )}
                >
                  {isEnabled ? "On" : "Off"}
                </button>
              </div>
              {isEnabled && budget !== null && (
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={15}
                    max={180}
                    step={15}
                    value={budget}
                    onChange={(e) =>
                      setBudgetValue(cat, Number(e.target.value))
                    }
                    className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-gray-200 accent-blue-600"
                  />
                  <span className="w-14 text-right text-sm font-medium text-gray-600">
                    {formatMinutes(budget)}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={onNext}
          className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Set Budgets
        </button>
        <button
          onClick={onNext}
          className="rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

interface ReadyStepProps {
  onFinish: () => void;
}

function ReadyStep({ onFinish }: ReadyStepProps) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-green-100 text-3xl">
        ✓
      </div>
      <h2 className="text-xl font-bold text-gray-900">You are all set!</h2>
      <p className="mt-3 text-gray-600">
        ScrollGuard is now tracking your browsing in the background. Click the
        extension icon anytime to check your content diet.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        Check back tomorrow to see your first content diet report.
      </p>
      <button
        onClick={onFinish}
        className="mt-6 w-full rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition-colors hover:bg-green-700"
      >
        Got it, start tracking!
      </button>
    </div>
  );
}
