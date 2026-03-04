"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ConversionDataPoint {
  date: string; // YYYY-MM-DD
  visitors: number;
  conversions: number;
  rate: number; // 0-100
}

interface ConversionChartProps {
  data: ConversionDataPoint[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

interface TooltipPayload {
  value: number;
  name: string;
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

  const rate = payload.find((p) => p.name === "rate");
  const visitors = payload.find((p) => p.name === "visitors");

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs text-slate-500 mb-2">{label}</p>
      {visitors && (
        <p className="text-xs text-slate-500">
          {visitors.value.toLocaleString()} visitors
        </p>
      )}
      {rate && (
        <p className="font-mono text-sm font-semibold text-indigo-600">
          {rate.value.toFixed(1)}% conversion
        </p>
      )}
    </div>
  );
}

export default function ConversionChart({ data }: ConversionChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-slate-400">
        No conversion data yet
      </div>
    );
  }

  const chartData = data.map((d) => ({
    date: formatDate(d.date),
    rate: d.rate,
    visitors: d.visitors,
  }));

  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={chartData} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: "#94A3B8" }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#94A3B8" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${v}%`}
          domain={[0, "auto"]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="rate"
          stroke="#4F46E5"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 4, strokeWidth: 0, fill: "#4F46E5" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
