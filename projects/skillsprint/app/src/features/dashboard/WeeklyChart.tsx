import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import { Card } from "@/components/ui/Card";
import clsx from "clsx";

function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().split("T")[0];
    if (iso) days.push(iso);
  }
  return days;
}

function getDayLabel(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short" });
}

export function WeeklyChart() {
  const user = useAuthStore((s) => s.user);
  const days = getLast7Days();
  const startDate = days[0] ?? "";

  const { data: sessions } = useQuery({
    queryKey: ["weeklySessions", user?.id, startDate],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase
        .from("sessions")
        .select("completed_at")
        .eq("user_id", user.id)
        .gte("completed_at", `${startDate}T00:00:00`);
      return data ?? [];
    },
    enabled: !!user,
  });

  const sessionsByDay = new Map<string, number>();
  for (const s of sessions ?? []) {
    const day = (s.completed_at as string).split("T")[0] ?? "";
    sessionsByDay.set(day, (sessionsByDay.get(day) ?? 0) + 1);
  }

  const maxSessions = Math.max(1, ...Array.from(sessionsByDay.values()));

  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold text-gray-700">This Week</h3>
      <div className="flex items-end justify-between gap-1">
        {days.map((day) => {
          const count = sessionsByDay.get(day) ?? 0;
          const height = count > 0 ? Math.max(20, (count / maxSessions) * 60) : 4;
          const isToday = day === days[days.length - 1];

          return (
            <div key={day} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={clsx(
                  "w-full max-w-[32px] rounded-t-md transition-all",
                  count > 0 ? "bg-primary-500" : "bg-gray-200"
                )}
                style={{ height: `${height}px` }}
              />
              <span
                className={clsx(
                  "text-[10px]",
                  isToday ? "font-bold text-primary-600" : "text-gray-400"
                )}
              >
                {getDayLabel(day)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
