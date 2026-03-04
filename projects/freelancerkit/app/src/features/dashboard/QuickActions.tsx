import { useNavigate } from "react-router-dom";
import { Plus, Users, Receipt, FileText } from "lucide-react";
import Card from "@/components/ui/Card";

function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      label: "Add Client",
      icon: Users,
      onClick: () => navigate("/clients"),
    },
    {
      label: "Create Invoice",
      icon: Receipt,
      onClick: () => navigate("/invoices/new"),
    },
    {
      label: "New Proposal",
      icon: FileText,
      onClick: () => navigate("/documents/new?type=proposal"),
    },
  ];

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Quick Actions
      </h2>
      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={action.onClick}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
          >
            <action.icon className="h-4 w-4" />
            <Plus className="h-3 w-3" />
            {action.label}
          </button>
        ))}
      </div>
    </Card>
  );
}

export default QuickActions;
