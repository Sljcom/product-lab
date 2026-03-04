"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ACTIVITY_TYPES, CHALLENGE_TEMPLATES } from "@/lib/constants";
import { createChallenge } from "@/features/challenges/challenge-actions";
import type { ActivityType, ChallengeUnit } from "@/types/challenge";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function CreateChallengeForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [activityType, setActivityType] = useState<ActivityType>("steps");
  const [customActivityName, setCustomActivityName] = useState("");
  const [unit, setUnit] = useState<ChallengeUnit>("steps");
  const [dailyGoal, setDailyGoal] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  function handleActivityTypeChange(type: ActivityType) {
    setActivityType(type);
    const info = ACTIVITY_TYPES.find((a) => a.value === type);
    if (info) setUnit(info.defaultUnit);
  }

  function handleTemplateSelect(template: (typeof CHALLENGE_TEMPLATES)[number]) {
    setTitle(template.title);
    setDescription(template.description);
    setActivityType(template.activity_type);
    setUnit(template.unit);
    setDailyGoal(String(template.daily_goal));
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + template.duration_days);
    setStartDate(start.toISOString().split("T")[0]!);
    setEndDate(end.toISOString().split("T")[0]!);
    setStep(2);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const result = await createChallenge({
      title,
      description: description || undefined,
      activity_type: activityType,
      custom_activity_name: activityType === "custom" ? customActivityName : undefined,
      unit,
      daily_goal: dailyGoal ? Number(dailyGoal) : undefined,
      start_date: startDate,
      end_date: endDate,
      is_public: isPublic,
    });

    setIsSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.data) {
      router.push(`/challenges/${result.data.id}`);
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Start from a template
            </h2>
            <div className="mt-3 grid gap-3">
              {CHALLENGE_TEMPLATES.map((template) => (
                <Card
                  key={template.title}
                  className="cursor-pointer transition-shadow hover:shadow-md"
                  onClick={() => handleTemplateSelect(template)}
                >
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">
                    {template.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {template.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500 dark:bg-gray-950 dark:text-gray-400">
                or create custom
              </span>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-4"
          >
            <Input
              label="Challenge Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 7-Day Plank Challenge"
              required
            />
            <Input
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this challenge about?"
            />

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Activity Type
              </label>
              <div className="grid grid-cols-4 gap-2">
                {ACTIVITY_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleActivityTypeChange(type.value)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-center text-xs font-medium transition-colors",
                      activityType === type.value
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                        : "border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-400",
                    )}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {activityType === "custom" && (
              <Input
                label="Custom Activity Name"
                value={customActivityName}
                onChange={(e) => setCustomActivityName(e.target.value)}
                placeholder="e.g., Swimming laps"
                required
              />
            )}

            <Button type="submit" className="w-full">
              Next
            </Button>
          </form>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Duration & Rules
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>

          <Input
            label={`Daily Goal (optional, ${unit})`}
            type="number"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(e.target.value)}
            placeholder="e.g., 10000"
            min={0}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Visibility
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsPublic(false)}
                className={cn(
                  "flex-1 rounded-lg border px-4 py-3 text-sm transition-colors",
                  !isPublic
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                    : "border-gray-200 dark:border-gray-700",
                )}
              >
                <div className="font-medium">Private</div>
                <div className="text-xs text-gray-500">Invite only</div>
              </button>
              <button
                type="button"
                onClick={() => setIsPublic(true)}
                className={cn(
                  "flex-1 rounded-lg border px-4 py-3 text-sm transition-colors",
                  isPublic
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                    : "border-gray-200 dark:border-gray-700",
                )}
              >
                <div className="font-medium">Public</div>
                <div className="text-xs text-gray-500">Anyone can join</div>
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setStep(1)}
              className="flex-1"
            >
              Back
            </Button>
            <Button type="submit" isLoading={isSubmitting} className="flex-1">
              Create Challenge
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
