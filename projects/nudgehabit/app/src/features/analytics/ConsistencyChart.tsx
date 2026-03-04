import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useHabitStore } from "@/stores/habitStore";
import { getLast30Days, formatDayOfWeek } from "@/lib/dates";
import { calculateOverallConsistency } from "@/lib/consistency";

function ConsistencyChart() {
  const { habits, entries, graceDays } = useHabitStore();

  const data = useMemo(() => {
    const days = getLast30Days();
    return days.map((date) => {
      const dayLabel = formatDayOfWeek(date);
      const entriesUpToDate = entries.filter((e) => e.date <= date);
      const graceDaysUpToDate = graceDays.filter((g) => g.date <= date);
      const score = calculateOverallConsistency(habits, entriesUpToDate, graceDaysUpToDate);
      return { date: dayLabel, score };
    });
  }, [habits, entries, graceDays]);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        Consistency Trend (30 days)
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              interval={6}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: "#9ca3af" }}
              width={30}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: 12,
              }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#22c55e" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ConsistencyChart;
