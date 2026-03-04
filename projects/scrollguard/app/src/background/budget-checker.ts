import type { ContentCategory, DailySummary, UserSettings } from "@/types";
import { getNudgeDismissals, saveNudgeDismissals } from "./storage";
import { CATEGORY_CONFIG } from "@/types";

export interface NudgeInfo {
  category: ContentCategory;
  categoryLabel: string;
  usedMinutes: number;
  budgetMinutes: number;
  percentage: number;
  threshold: number;
}

export async function checkBudgets(
  daily: DailySummary,
  settings: UserSettings,
): Promise<NudgeInfo | null> {
  const dismissals = await getNudgeDismissals();
  const now = Date.now();

  // Check each category that has a budget
  for (const [cat, budget] of Object.entries(settings.budgets)) {
    const category = cat as ContentCategory;
    if (budget === null) continue;

    const used = daily.categories[category];
    const percentage = (used / budget) * 100;

    // Find the highest threshold that's been crossed
    const sortedThresholds = [...settings.nudgeThresholds].sort(
      (a, b) => b - a,
    );
    for (const threshold of sortedThresholds) {
      if (percentage >= threshold) {
        // Check cooldown
        const lastDismissed = dismissals[category];
        if (
          lastDismissed &&
          now - lastDismissed < settings.nudgeCooldownMinutes * 60 * 1000
        ) {
          break; // This category is in cooldown
        }

        return {
          category,
          categoryLabel: CATEGORY_CONFIG[category].label,
          usedMinutes: Math.round(used),
          budgetMinutes: budget,
          percentage: Math.round(percentage),
          threshold,
        };
      }
    }
  }

  return null;
}

export async function dismissNudge(category: ContentCategory): Promise<void> {
  const dismissals = await getNudgeDismissals();
  dismissals[category] = Date.now();
  await saveNudgeDismissals(dismissals);
}
