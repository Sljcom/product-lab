import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useHabitStore } from "@/stores/habitStore";
import { getDayOfWeek } from "@/lib/dates";
import { DAY_LABELS } from "@/lib/schedule";

function BestDayChart() {
  const { entries } = useHabitStore();

  const data = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0, 0];
    const totals = [0, 0, 0, 0, 0, 0, 0];

    for (const entry of entries) {
      const day = getDayOfWeek(entry.date);
      if (totals[day] !== undefined) totals[day]++;
      if (entry.completed && counts[day] !== undefined) counts[day]++;
    }

    return DAY_LABELS.map((label, i) => ({
      day: label,
      rate: totals[i] ? Math.round((counts[i]! / totals[i]!) * 100) : 0,
    }));
  }, [entries]);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        Best Day of Week
      </h3>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#9ca3af" }} width={30} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: 12,
              }}
              formatter={(value) => [`${String(value)}%`, "Completion"]}
            />
            <Bar dataKey="rate" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BestDayChart;
