import { useState } from "react";
import { Download } from "lucide-react";
import { exportAllData } from "./useSettings";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

function DataExport() {
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    setLoading(true);
    try {
      const jsonData = await exportAllData();
      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `freelancerkit-export-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Export failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-2 text-lg font-semibold text-gray-900">
        Export Your Data
      </h2>
      <p className="mb-4 text-sm text-gray-500">
        Download all your data (clients, invoices, projects, documents) as a
        JSON file.
      </p>
      <Button variant="secondary" onClick={handleExport} loading={loading}>
        <Download className="mr-1.5 h-4 w-4" />
        Export All Data
      </Button>
    </Card>
  );
}

export default DataExport;
