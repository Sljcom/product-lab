import { supabase } from "@/lib/supabase";
import type { CardProgress } from "@/types/progress";
import { clampNumber, getToday } from "@/lib/utils";

const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;
const MAX_EASE = 2.5;
const MASTERY_INTERVAL = 14;
const MASTERY_REPS = 3;

export function calculateNextReview(
  current: Pick<CardProgress, "ease_factor" | "interval_days" | "repetitions">,
  quality: "got_it" | "need_practice"
): {
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  next_review: string;
  is_mastered: boolean;
} {
  const today = new Date();

  if (quality === "got_it") {
    const newReps = current.repetitions + 1;
    let newInterval: number;

    if (newReps === 1) {
      newInterval = 1;
    } else if (newReps === 2) {
      newInterval = 3;
    } else {
      newInterval = Math.round(current.interval_days * current.ease_factor);
    }

    const newEase = clampNumber(
      current.ease_factor + 0.1,
      MIN_EASE,
      MAX_EASE
    );
    const isMastered =
      newReps >= MASTERY_REPS && newInterval >= MASTERY_INTERVAL;

    today.setDate(today.getDate() + newInterval);

    return {
      ease_factor: newEase,
      interval_days: newInterval,
      repetitions: newReps,
      next_review: today.toISOString().split("T")[0] ?? getToday(),
      is_mastered: isMastered,
    };
  }

  // Need more practice — reset
  today.setDate(today.getDate() + 1);

  return {
    ease_factor: clampNumber(current.ease_factor - 0.2, MIN_EASE, MAX_EASE),
    interval_days: 1,
    repetitions: 0,
    next_review: today.toISOString().split("T")[0] ?? getToday(),
    is_mastered: false,
  };
}

export async function getDueCards(
  userId: string,
  sprintId: string
): Promise<CardProgress[]> {
  const today = getToday();
  const { data } = await supabase
    .from("card_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("sprint_id", sprintId)
    .eq("is_mastered", false)
    .lte("next_review", today)
    .order("next_review", { ascending: true });

  return (data ?? []) as CardProgress[];
}

export async function getSeenCardIds(
  userId: string,
  sprintId: string
): Promise<Set<string>> {
  const { data } = await supabase
    .from("card_progress")
    .select("card_id")
    .eq("user_id", userId)
    .eq("sprint_id", sprintId);

  return new Set((data ?? []).map((d) => d.card_id));
}

export async function upsertCardProgress(
  userId: string,
  sprintId: string,
  cardId: string,
  quality: "got_it" | "need_practice"
): Promise<void> {
  // Check if progress exists
  const { data: existing } = await supabase
    .from("card_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("sprint_id", sprintId)
    .eq("card_id", cardId)
    .maybeSingle();

  const current = existing
    ? {
        ease_factor: existing.ease_factor as number,
        interval_days: existing.interval_days as number,
        repetitions: existing.repetitions as number,
      }
    : { ease_factor: DEFAULT_EASE, interval_days: 0, repetitions: 0 };

  const next = calculateNextReview(current, quality);

  if (existing) {
    await supabase
      .from("card_progress")
      .update({
        ...next,
        last_reviewed: new Date().toISOString(),
      })
      .eq("id", existing.id);
  } else {
    await supabase.from("card_progress").insert({
      user_id: userId,
      sprint_id: sprintId,
      card_id: cardId,
      ...next,
      last_reviewed: new Date().toISOString(),
    });
  }
}
