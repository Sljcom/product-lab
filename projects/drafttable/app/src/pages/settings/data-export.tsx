import { useState } from "react";
import { Download } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function DataExport() {
  const user = useAuthStore((s) => s.user);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!user) return;
    setIsExporting(true);
    try {
      const [campaigns, npcs, encounters, loot, recaps] = await Promise.all([
        supabase.from("campaigns").select("*").eq("user_id", user.id),
        supabase
          .from("npcs")
          .select("*, campaigns!inner(user_id)")
          .eq("campaigns.user_id", user.id),
        supabase
          .from("encounters")
          .select("*, campaigns!inner(user_id)")
          .eq("campaigns.user_id", user.id),
        supabase
          .from("loot_tables")
          .select("*, campaigns!inner(user_id)")
          .eq("campaigns.user_id", user.id),
        supabase
          .from("session_recaps")
          .select("*, campaigns!inner(user_id)")
          .eq("campaigns.user_id", user.id),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        campaigns: campaigns.data,
        npcs: npcs.data,
        encounters: encounters.data,
        loot_tables: loot.data,
        session_recaps: recaps.data,
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `drafttable-export-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Card padding="lg">
      <h2 className="mb-2 text-lg font-semibold text-surface-900">
        Export Your Data
      </h2>
      <p className="mb-4 text-sm text-surface-500">
        Download all your campaigns, NPCs, encounters, loot tables, and session
        recaps as a JSON file.
      </p>
      <Button
        variant="secondary"
        onClick={() => void handleExport()}
        loading={isExporting}
      >
        <Download className="size-4" />
        Export All Data
      </Button>
    </Card>
  );
}

export default DataExport;
