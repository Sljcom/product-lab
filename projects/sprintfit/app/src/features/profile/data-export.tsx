"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/features/auth/use-auth";
import { useToast } from "@/components/ui/toast";
import { Download } from "lucide-react";
import { useState } from "react";

export function DataExport() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const supabase = createClient();

  async function handleExport() {
    if (!user) return;
    setIsExporting(true);

    try {
      const [profileRes, challengesRes, activitiesRes, badgesRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).single(),
        supabase.from("challenge_participants").select("*, challenges(*)").eq("user_id", user.id),
        supabase.from("activity_logs").select("*").eq("user_id", user.id),
        supabase.from("user_badges").select("*").eq("user_id", user.id),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        profile: profileRes.data,
        challenges: challengesRes.data,
        activityLogs: activitiesRes.data,
        badges: badgesRes.data,
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sprintfit-data-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast("Data exported successfully!");
    } catch {
      showToast("Failed to export data", "error");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
      <h3 className="font-medium text-gray-900 dark:text-gray-100">Export Your Data</h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Download all your personal data as a JSON file.
      </p>
      <Button
        variant="secondary"
        size="sm"
        className="mt-3"
        onClick={handleExport}
        isLoading={isExporting}
      >
        <Download className="mr-1.5 h-4 w-4" />
        Export Data
      </Button>
    </div>
  );
}
