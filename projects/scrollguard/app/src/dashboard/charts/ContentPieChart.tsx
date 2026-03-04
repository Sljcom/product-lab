import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { CATEGORY_CONFIG, CATEGORIES } from "@/types";
import type { ContentCategory } from "@/types";
import { formatMinutes } from "@/lib/time-format";

interface ContentPieChartProps {
  categories: Record<ContentCategory, number>;
  totalMinutes: number;
}

function ContentPieChart({ categories, totalMinutes }: ContentPieChartProps) {
  const data = CATEGORIES.filter((cat) => (categories[cat] ?? 0) > 0).map(
    (cat) => ({
      name: CATEGORY_CONFIG[cat].label,
      value: categories[cat] ?? 0,
      color: CATEGORY_CONFIG[cat].color,
      icon: CATEGORY_CONFIG[cat].icon,
    })
  );

  if (data.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-400">No data yet</p>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ payload }) => {
              const item = payload?.[0]?.payload as
                | (typeof data)[number]
                | undefined;
              if (!item) return null;
              const pct =
                totalMinutes > 0
                  ? Math.round((item.value / totalMinutes) * 100)
                  : 0;
              return (
                <div className="rounded-lg bg-white px-3 py-2 text-sm shadow-lg ring-1 ring-gray-200">
                  <span className="font-medium">
                    {item.icon} {item.name}
                  </span>
                  <br />
                  <span className="text-gray-500">
                    {formatMinutes(item.value)} ({pct}%)
                  </span>
                </div>
              );
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1.5">
            <div
              className="size-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-gray-600">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContentPieChart;
