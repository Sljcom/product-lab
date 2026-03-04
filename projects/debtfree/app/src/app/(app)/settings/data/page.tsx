"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useAppStore } from "@/stores/app-store";

export default function DataPage() {
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const addToast = useAppStore((s) => s.addToast);
  const router = useRouter();
  const supabase = createClient();

  const handleExport = async () => {
    setExporting(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setExporting(false); return; }

    const [debtsRes, paymentsRes, profileRes, badgesRes] = await Promise.all([
      supabase.from("debts").select("*").eq("user_id", user.id),
      supabase.from("payments").select("*").eq("user_id", user.id),
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("badges").select("*").eq("user_id", user.id),
    ]);

    const exportData = {
      exportDate: new Date().toISOString(),
      profile: profileRes.data,
      debts: debtsRes.data,
      payments: paymentsRes.data,
      badges: badgesRes.data,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `debtfree-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(false);
    addToast({ message: "Data exported!", type: "success" });
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete your account and ALL data? This cannot be undone.")) return;
    if (!confirm("This is permanent. All your data will be permanently deleted. Continue?")) return;

    setDeleting(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setDeleting(false); return; }

    // Delete data in order
    await supabase.from("payments").delete().eq("user_id", user.id);
    await supabase.from("badges").delete().eq("user_id", user.id);
    await supabase.from("debts").delete().eq("user_id", user.id);
    await supabase.from("subscriptions").delete().eq("user_id", user.id);
    await supabase.from("profiles").delete().eq("id", user.id);

    // Sign out
    await supabase.auth.signOut();
    router.push("/?deleted=true");
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Data</h1>

      <Card>
        <h2 className="mb-2 font-semibold text-gray-900">Export Data</h2>
        <p className="mb-3 text-sm text-gray-500">
          Download all your debts, payments, and profile data as a JSON file.
        </p>
        <Button variant="secondary" loading={exporting} onClick={handleExport}>
          Export All Data
        </Button>
      </Card>

      <Card className="border-red-200">
        <h2 className="mb-2 font-semibold text-red-600">Delete Account</h2>
        <p className="mb-3 text-sm text-gray-500">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button variant="danger" loading={deleting} onClick={handleDelete}>
          Delete My Account
        </Button>
      </Card>
    </div>
  );
}
