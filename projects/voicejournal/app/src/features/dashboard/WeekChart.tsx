import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { MOOD_CHART_COLORS } from "@/lib/mood";
import type { DayMood } from "./useMoodData";

interface WeekChartProps {
  data: DayMood[];
}

function WeekChart({ data }: WeekChartProps) {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => [`${String(value)} entries`, "Entries"]}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="entryCount" radius={[6, 6, 0, 0]}>
            {data.map((day) => (
              <Cell
                key={day.date}
                fill={
                  day.mood
                    ? MOOD_CHART_COLORS[day.mood]
                    : "#e5e7eb"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WeekChart;
