"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
} from "recharts";
import { getScoreHex } from "@/lib/utils/grades";

interface TrendSparklineProps {
  data: { date: string; score: number }[];
  height?: number;
}

function TrendSparkline({ data, height = 40 }: TrendSparklineProps) {
  if (data.length < 2) return null;

  const latestScore = data[data.length - 1]?.score ?? 50;
  const color = getScoreHex(latestScore);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="score"
          stroke={color}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#F9FAFB",
          }}
          labelStyle={{ color: "#9CA3AF" }}
          formatter={(value) => [`${value}/100`, "Score"]}
          labelFormatter={(label) => String(label)}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default TrendSparkline;
