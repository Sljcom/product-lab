"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

function DataExport() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/account/export");
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `resumeforge-data-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Your Data</h2>
      <Card>
        <p className="mb-4 text-sm text-gray-600">
          Download all your data including resumes, tailoring history, and account information as a JSON file.
        </p>
        <Button variant="outline" onClick={handleExport} loading={loading}>
          Export My Data
        </Button>
      </Card>
    </section>
  );
}

export default DataExport;
