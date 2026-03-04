"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { exportData } from "@/actions/account";

export function DataExport() {
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    setLoading(true);
    const result = await exportData();
    setLoading(false);

    if ("error" in result) {
      toast.error("Failed to export data");
      return;
    }

    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gatherup-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported!");
  }

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-700">Export Data</h3>
      <p className="mt-1 text-sm text-gray-500">
        Download all your events, RSVPs, and profile data as JSON.
      </p>
      <Button
        variant="secondary"
        className="mt-2"
        onClick={handleExport}
        loading={loading}
      >
        Export My Data
      </Button>
    </div>
  );
}
