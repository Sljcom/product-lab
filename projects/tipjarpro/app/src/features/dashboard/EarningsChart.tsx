"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { EarningsSummary } from "@/types/transaction";

interface EarningsChartProps {
  data: EarningsSummary[];
  currentMonth: string; // YYYY-MM
}

function formatMonth(yyyymm: string) {
  const [year, month] = yyyymm.split("-");
  const date = new Date(parseInt(year!), parseInt(month!) - 1, 1);
  return date.toLocaleDateString("en-US", { month: "short" });
}

interface TooltipPayload {
  value: number;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="font-mono text-base font-semibold text-slate-900">
        ${(payload[0]?.value ?? 0).toFixed(2)}
      </p>
    </div>
  );
}

export default function EarningsChart({ data, currentMonth }: EarningsChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-slate-400">
        No earnings data yet
      </div>
    );
  }

  const chartData = data.map((d) => ({
    month: formatMonth(d.month),
    total: d.total,
    isCurrent: d.month === currentMonth,
  }));

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={chartData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: "#94A3B8" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#94A3B8" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${v}`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
        <Bar dataKey="total" radius={[6, 6, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell
              key={index}
              fill={entry.isCurrent ? "#4F46E5" : "#C7D2FE"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
