import { DollarSign, Clock, AlertTriangle, Users } from "lucide-react";
import Card from "@/components/ui/Card";
import { formatCurrency } from "@/lib/utils";

interface DashboardStatsProps {
  revenueThisMonth: number;
  outstandingAmount: number;
  outstandingCount: number;
  overdueAmount: number;
  overdueCount: number;
  totalClients: number;
}

function DashboardStats({
  revenueThisMonth,
  outstandingAmount,
  outstandingCount,
  overdueAmount,
  overdueCount,
  totalClients,
}: DashboardStatsProps) {
  const stats = [
    {
      label: "Revenue This Month",
      value: formatCurrency(revenueThisMonth),
      icon: DollarSign,
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Outstanding",
      value: formatCurrency(outstandingAmount),
      sub: `${outstandingCount} invoice${outstandingCount !== 1 ? "s" : ""}`,
      icon: Clock,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Overdue",
      value: formatCurrency(overdueAmount),
      sub: `${overdueCount} invoice${overdueCount !== 1 ? "s" : ""}`,
      icon: AlertTriangle,
      color: overdueCount > 0 ? "text-red-600 bg-red-50" : "text-gray-600 bg-gray-50",
    },
    {
      label: "Total Clients",
      value: String(totalClients),
      icon: Users,
      color: "text-purple-600 bg-purple-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <div className="flex items-center gap-3">
            <div className={`rounded-lg p-2 ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              {stat.sub && (
                <p className="text-xs text-gray-400">{stat.sub}</p>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default DashboardStats;
