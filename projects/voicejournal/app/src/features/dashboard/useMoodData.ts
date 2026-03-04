import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import type { Entry, MoodType } from "@/types/entry";
import { startOfWeek, endOfWeek, format, subDays, eachDayOfInterval } from "date-fns";

export interface DayMood {
  date: string;
  label: string;
  mood: MoodType | null;
  entryCount: number;
}

export function useWeekMoodData() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: ["mood-week", userId],
    queryFn: async (): Promise<DayMood[]> => {
      if (!userId) return [];

      const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
      const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });

      const { data, error } = await supabase
        .from("entries")
        .select("mood_primary, created_at")
        .eq("user_id", userId)
        .gte("created_at", weekStart.toISOString())
        .lte("created_at", weekEnd.toISOString())
        .order("created_at", { ascending: true });

      if (error) throw error;

      const entries = (data ?? []) as Pick<Entry, "mood_primary" | "created_at">[];

      const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

      return days.map((day) => {
        const dayStr = format(day, "yyyy-MM-dd");
        const dayEntries = entries.filter(
          (e) => format(new Date(e.created_at), "yyyy-MM-dd") === dayStr
        );

        const moodCounts: Partial<Record<MoodType, number>> = {};
        for (const e of dayEntries) {
          moodCounts[e.mood_primary] = (moodCounts[e.mood_primary] ?? 0) + 1;
        }

        let dominantMood: MoodType | null = null;
        let maxCount = 0;
        for (const [mood, count] of Object.entries(moodCounts)) {
          if (count > maxCount) {
            maxCount = count;
            dominantMood = mood as MoodType;
          }
        }

        return {
          date: dayStr,
          label: format(day, "EEE"),
          mood: dominantMood,
          entryCount: dayEntries.length,
        };
      });
    },
    enabled: !!userId,
  });
}

export function useMoodStats() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: ["mood-stats", userId],
    queryFn: async () => {
      if (!userId) return null;

      const thirtyDaysAgo = subDays(new Date(), 30);
      const { data, error } = await supabase
        .from("entries")
        .select("mood_primary")
        .eq("user_id", userId)
        .gte("created_at", thirtyDaysAgo.toISOString());

      if (error) throw error;

      const entries = (data ?? []) as Pick<Entry, "mood_primary">[];
      const moodCounts: Partial<Record<MoodType, number>> = {};
      for (const e of entries) {
        moodCounts[e.mood_primary] = (moodCounts[e.mood_primary] ?? 0) + 1;
      }

      const sorted = Object.entries(moodCounts)
        .sort(([, a], [, b]) => b - a)
        .map(([mood, count]) => ({ mood: mood as MoodType, count }));

      return {
        totalEntries: entries.length,
        moodBreakdown: sorted,
        topMood: sorted[0]?.mood ?? null,
      };
    },
    enabled: !!userId,
  });
}
