import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Moon } from "lucide-react";
import type { SleepLog } from "@/types/sleep-log";
import {
  formatShortDate,
  formatDayOfWeek,
  getSleepDuration,
  formatDuration,
} from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";

interface ChartDataPoint {
  date: string;
  label: string;
  quality: number;
  duration: string;
  wakeUps: number;
}

interface SleepQualityChartProps {
  logs: SleepLog[];
  days?: 7 | 30 | 90;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartDataPoint }>;
}) {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0]?.payload;
  if (!data) return null;

  return (
    <div className="rounded-xl border border-dusk-light bg-dusk px-4 py-3 shadow-glow-strong">
      <p className="mb-1.5 text-sm font-semibold text-moonlight">
        {data.date}
      </p>
      <div className="space-y-1 text-xs">
        <div className="flex items-center justify-between gap-4">
          <span className="text-mist">Quality</span>
          <span
            className={cn(
              "font-bold",
              data.quality >= 8
                ? "text-mint"
                : data.quality >= 5
                  ? "text-amber"
                  : "text-coral"
            )}
          >
            {data.quality}/10
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-mist">Duration</span>
          <span className="font-semibold text-lavender-light">
            {data.duration}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-mist">Wake-ups</span>
          <span
            className={cn(
              "font-semibold",
              data.wakeUps === 0 ? "text-teal" : "text-peach"
            )}
          >
            {data.wakeUps}
          </span>
        </div>
      </div>
    </div>
  );
}

export function SleepQualityChart({
  logs,
  days = 7,
}: SleepQualityChartProps) {
  const data = useMemo(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().slice(0, 10);

    return [...logs]
      .filter((log) => log.date >= cutoffStr)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((log) => ({
        date: formatShortDate(log.date),
        label:
          days === 7
            ? formatDayOfWeek(log.date)
            : formatShortDate(log.date),
        quality: log.sleepQuality,
        duration: formatDuration(
          getSleepDuration(log.bedtime, log.wakeTime)
        ),
        wakeUps: log.wakeUps,
      }));
  }, [logs, days]);

  if (data.length === 0) {
    return (
      <div className="flex h-48 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-dusk-light">
        <Moon className="size-8 text-mist/40" />
        <p className="text-sm text-mist">
          No sleep data for the last {days} days
        </p>
        <p className="text-xs text-mist/60">
          Log your sleep to see trends here
        </p>
      </div>
    );
  }

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, left: -20, bottom: 4 }}
        >
          <defs>
            <linearGradient
              id="sleepQualityGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.35} />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 6"
            stroke="#334155"
            strokeOpacity={0.4}
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            dy={6}
          />
          <YAxis
            domain={[0, 10]}
            ticks={[0, 2, 4, 6, 8, 10]}
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            dx={-4}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "#A78BFA",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
          <Area
            type="monotone"
            dataKey="quality"
            stroke="#7C3AED"
            strokeWidth={2.5}
            fill="url(#sleepQualityGradient)"
            dot={{
              fill: "#7C3AED",
              r: 3.5,
              strokeWidth: 2,
              stroke: "#1E293B",
            }}
            activeDot={{
              r: 6,
              fill: "#A78BFA",
              stroke: "#7C3AED",
              strokeWidth: 2,
            }}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
