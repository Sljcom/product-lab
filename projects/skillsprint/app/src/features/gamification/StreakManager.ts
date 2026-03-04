import { supabase } from "@/lib/supabase";
import { getToday, isYesterday } from "@/lib/utils";

export interface StreakResult {
  newStreak: number;
  streakContinued: boolean;
  streakBroken: boolean;
  freezeUsed: boolean;
}

export async function updateStreak(userId: string): Promise<StreakResult> {
  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "current_streak, longest_streak, last_session_date, streak_freezes"
    )
    .eq("id", userId)
    .single();

  if (!profile) {
    return {
      newStreak: 1,
      streakContinued: false,
      streakBroken: false,
      freezeUsed: false,
    };
  }

  const today = getToday();
  const lastDate = profile.last_session_date as string | null;

  // Already did a session today
  if (lastDate === today) {
    return {
      newStreak: profile.current_streak,
      streakContinued: true,
      streakBroken: false,
      freezeUsed: false,
    };
  }

  let newStreak: number;
  let streakBroken = false;
  let freezeUsed = false;

  if (isYesterday(lastDate)) {
    // Consecutive day — continue streak
    newStreak = profile.current_streak + 1;
  } else if (lastDate && !isYesterday(lastDate) && profile.streak_freezes > 0) {
    // Missed a day but have a freeze
    newStreak = profile.current_streak + 1;
    freezeUsed = true;
    await supabase
      .from("profiles")
      .update({ streak_freezes: profile.streak_freezes - 1 })
      .eq("id", userId);
  } else if (!lastDate) {
    // First session ever
    newStreak = 1;
  } else {
    // Streak broken
    newStreak = 1;
    streakBroken = true;
  }

  const newLongest = Math.max(profile.longest_streak, newStreak);

  await supabase
    .from("profiles")
    .update({
      current_streak: newStreak,
      longest_streak: newLongest,
      last_session_date: today,
    })
    .eq("id", userId);

  return {
    newStreak,
    streakContinued: !streakBroken && !freezeUsed,
    streakBroken,
    freezeUsed,
  };
}
