import { useState } from "react";
import { Download } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { toast } from "@/lib/toast";

export function DataExport() {
  const profile = useAuthStore((s) => s.profile);
  const [isExporting, setIsExporting] = useState(false);

  async function handleExport() {
    if (!profile) return;
    setIsExporting(true);

    try {
      const [profileData, sprintsData, sessionsData, progressData] =
        await Promise.all([
          supabase.from("profiles").select("*").eq("id", profile.id).single(),
          supabase
            .from("user_sprints")
            .select("*")
            .eq("user_id", profile.id),
          supabase
            .from("sessions")
            .select("*")
            .eq("user_id", profile.id),
          supabase
            .from("card_progress")
            .select("*")
            .eq("user_id", profile.id),
        ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        profile: profileData.data,
        sprints: sprintsData.data,
        sessions: sessionsData.data,
        cardProgress: progressData.data,
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `skillsprint-data-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);

      toast("Data exported successfully", "success");
    } catch {
      toast("Failed to export data", "error");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-2 text-lg font-bold text-gray-900">Export Data</h2>
      <p className="mb-4 text-sm text-gray-500">
        Download all your data including profile, progress, and session history
        as a JSON file.
      </p>
      <Button
        variant="secondary"
        onClick={handleExport}
        isLoading={isExporting}
      >
        <Download className="mr-2 size-4" />
        Export My Data
      </Button>
    </Card>
  );
}
