import { useState } from "react";
import { useDailySummary } from "@/hooks/useDailySummary";
import { useSettings } from "@/hooks/useSettings";
import { getToday, getDateLabel, getPreviousDays } from "@/lib/date-utils";
import { formatMinutes } from "@/lib/time-format";
import { CATEGORY_CONFIG, CATEGORIES } from "@/types";
import ContentPieChart from "../charts/ContentPieChart";
import TopSitesList from "../charts/TopSitesList";

function DailyView() {
  const availableDates = getPreviousDays(7);
  const [selectedDate, setSelectedDate] = useState(getToday());
  const { data: summary, isLoading } = useDailySummary(selectedDate);
  const { settings } = useSettings();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  const sortedCategories = [...CATEGORIES]
    .filter((cat) => (summary.categories[cat] ?? 0) > 0)
    .sort((a, b) => (summary.categories[b] ?? 0) - (summary.categories[a] ?? 0));

  return (
    <div className="space-y-6">
      {/* Date Navigation */}
      <div className="flex items-center gap-2">
        {availableDates.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              date === selectedDate
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-500 hover:bg-gray-100"
            }`}
          >
            {getDateLabel(date)}
          </button>
        ))}
      </div>

      {/* Summary Header */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
          {getDateLabel(selectedDate)}
        </p>
        <p className="mt-1 text-3xl font-bold text-gray-900">
          {formatMinutes(summary.totalMinutes)}
        </p>
        <p className="mt-1 text-sm text-gray-500">total browsing tracked</p>
      </div>

      {/* Content Diet + Categories */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pie Chart */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            Content Diet
          </h2>
          {summary.totalMinutes === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">
              No data yet for this day
            </p>
          ) : (
            <ContentPieChart
              categories={summary.categories}
              totalMinutes={summary.totalMinutes}
            />
          )}
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            Time by Category
          </h2>
          {sortedCategories.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">
              No browsing data yet
            </p>
          ) : (
            <div className="space-y-3">
              {sortedCategories.map((category) => {
                const minutes = summary.categories[category] ?? 0;
                const config = CATEGORY_CONFIG[category];
                const percentage =
                  summary.totalMinutes > 0
                    ? (minutes / summary.totalMinutes) * 100
                    : 0;
                const budget = settings.budgets[category];

                return (
                  <CategoryRow
                    key={category}
                    label={config.label}
                    icon={config.icon}
                    color={config.color}
                    minutes={minutes}
                    percentage={percentage}
                    budget={budget}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Top Sites */}
      {summary.topSites.length > 0 && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            Top Sites
          </h2>
          <TopSitesList
            sites={summary.topSites}
            totalMinutes={summary.totalMinutes}
          />
        </div>
      )}
    </div>
  );
}

interface CategoryRowProps {
  label: string;
  icon: string;
  color: string;
  minutes: number;
  percentage: number;
  budget: number | null;
}

function CategoryRow({
  label,
  icon,
  color,
  minutes,
  percentage,
  budget,
}: CategoryRowProps) {
  const isOverBudget = budget !== null && minutes > budget;

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <span className="font-medium text-gray-700">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-900">{formatMinutes(minutes)}</span>
          {budget !== null && (
            <span
              className={`text-xs ${isOverBudget ? "text-red-500" : "text-gray-400"}`}
            >
              / {formatMinutes(budget)}
            </span>
          )}
        </div>
      </div>
      <div className="mt-1 h-2 rounded-full bg-gray-100">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${Math.min(percentage, 100)}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}

export default DailyView;
