import { supabase } from "@/lib/supabase";
import { XP_AMOUNTS, getLevelFromXP } from "@/types/gamification";
import type { XPSource } from "@/types/gamification";

export function calculateXPForSource(source: XPSource): number {
  return XP_AMOUNTS[source];
}

export function calculateSessionXP(
  cardsViewed: number,
  quizCorrect: number,
  quizIncorrect: number
): number {
  return (
    cardsViewed * XP_AMOUNTS.card_viewed +
    quizCorrect * XP_AMOUNTS.quiz_correct +
    quizIncorrect * XP_AMOUNTS.quiz_incorrect +
    XP_AMOUNTS.session_complete
  );
}

export async function awardXP(
  userId: string,
  xpToAdd: number
): Promise<{ newTotalXP: number; newLevel: number; leveledUp: boolean }> {
  const { data: profile } = await supabase
    .from("profiles")
    .select("total_xp, level")
    .eq("id", userId)
    .single();

  const currentXP = profile?.total_xp ?? 0;
  const currentLevel = profile?.level ?? 1;
  const newTotalXP = currentXP + xpToAdd;
  const newLevel = getLevelFromXP(newTotalXP);
  const leveledUp = newLevel > currentLevel;

  await supabase
    .from("profiles")
    .update({ total_xp: newTotalXP, level: newLevel })
    .eq("id", userId);

  return { newTotalXP, newLevel, leveledUp };
}
