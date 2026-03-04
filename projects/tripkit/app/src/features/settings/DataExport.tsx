import { useState } from "react";
import { supabase } from "@/core/supabase/client";
import { useAuth } from "@/core/auth/useAuth";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageContainer } from "@/components/layout/PageContainer";

export function DataExportPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const [trips, activities, tasks, expenses] = await Promise.all([
        supabase.from("trip_members").select("trip_id").eq("user_id", user.id),
        supabase.from("activities").select("*").eq("created_by", user.id),
        supabase.from("tasks").select("*").eq("created_by", user.id),
        supabase.from("expenses").select("*").eq("paid_by", user.id),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        user: { id: user.id, email: user.email, name: user.name },
        tripMemberships: trips.data,
        activities: activities.data,
        tasks: tasks.data,
        expenses: expenses.data,
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tripkit-data-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Export Your Data</h1>
      <Card className="p-6">
        <p className="mb-4 text-sm text-gray-600">
          Download all your TripKit data as a JSON file. This includes your trips,
          activities, tasks, and expenses.
        </p>
        <Button onClick={handleExport} loading={loading}>
          Download My Data
        </Button>
      </Card>
    </PageContainer>
  );
}
