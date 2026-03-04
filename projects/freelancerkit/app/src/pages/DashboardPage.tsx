import { useDashboard } from "@/features/dashboard/useDashboard";
import DashboardStats from "@/features/dashboard/DashboardStats";
import QuickActions from "@/features/dashboard/QuickActions";
import RecentActivity from "@/features/dashboard/RecentActivity";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import { LayoutDashboard } from "lucide-react";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const { data, isLoading } = useDashboard();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!data || data.totalClients === 0) {
    return (
      <EmptyState
        icon={<LayoutDashboard className="h-12 w-12" />}
        title="Welcome to FreelancerKit!"
        description="Let's set up your first client to get started."
        actionLabel="Add Your First Client"
        onAction={() => navigate("/clients")}
      />
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      <DashboardStats
        revenueThisMonth={data.revenueThisMonth}
        outstandingAmount={data.outstandingAmount}
        outstandingCount={data.outstandingCount}
        overdueAmount={data.overdueAmount}
        overdueCount={data.overdueCount}
        totalClients={data.totalClients}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <QuickActions />
        <RecentActivity invoices={data.recentInvoices} />
      </div>
    </div>
  );
}

export default DashboardPage;
