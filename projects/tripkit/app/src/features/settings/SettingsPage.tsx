import { Link } from "react-router-dom";
import { Download, Trash2, Shield, FileText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/core/auth/useAuth";
import { Avatar } from "@/components/ui/Avatar";

export function SettingsPage() {
  const { user } = useAuth();

  const settingsLinks = [
    { to: "/settings/data", icon: Download, label: "Export My Data", description: "Download all your data as JSON" },
    { to: "/settings/delete", icon: Trash2, label: "Delete Account", description: "Permanently delete your account and data" },
    { to: "/privacy", icon: Shield, label: "Privacy Policy", description: "How we handle your data" },
    { to: "/terms", icon: FileText, label: "Terms of Service", description: "Our terms and conditions" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Avatar
            name={user?.name ?? user?.email ?? "User"}
            size="lg"
          />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {user?.name ?? "User"}
            </h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        {settingsLinks.map(({ to, icon: Icon, label, description }) => (
          <Link key={to} to={to}>
            <Card className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50">
              <Icon className="h-5 w-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">{label}</p>
                <p className="text-sm text-gray-500">{description}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
