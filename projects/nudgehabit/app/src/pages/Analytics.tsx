import ConsistencyChart from "@/features/analytics/ConsistencyChart";
import BestDayChart from "@/features/analytics/BestDayChart";
import HabitBreakdown from "@/features/analytics/HabitBreakdown";
import { useAuthStore } from "@/stores/authStore";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/Button";
import { useNavigate } from "react-router-dom";

function Analytics() {
  const { isPro } = useAuthStore();
  const navigate = useNavigate();

  if (!isPro) {
    return (
      <div className="px-4 py-6">
        <EmptyState
          emoji={"\u{1F4CA}"}
          title="Pro Analytics"
          description="Unlock detailed charts, trends, and habit breakdowns with NudgeHabit Pro."
          action={<Button onClick={() => navigate("/upgrade")}>Upgrade to Pro</Button>}
        />
      </div>
    );
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
      <ConsistencyChart />
      <BestDayChart />
      <HabitBreakdown />
    </div>
  );
}

export default Analytics;
