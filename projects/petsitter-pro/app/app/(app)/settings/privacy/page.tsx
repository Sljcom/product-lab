"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { useUIStore } from "@/stores/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PrivacySettingsPage() {
  const addToast = useUIStore((s) => s.addToast);
  const router = useRouter();
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState("");

  const handleExport = async () => {
    setExporting(true);
    const res = await fetch("/api/export/data");
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "petsitterpro-data.json";
      a.click();
      URL.revokeObjectURL(url);
      addToast("Data exported!", "success");
    } else {
      addToast("Export failed. Please try again.", "error");
    }
    setExporting(false);
  };

  const handleDelete = async () => {
    if (confirmDelete !== "DELETE") {
      addToast('Type "DELETE" to confirm.', "error");
      return;
    }
    setDeleting(true);
    const res = await fetch("/api/account", { method: "DELETE" });
    if (res.ok) {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
    } else {
      addToast("Deletion failed. Please try again.", "error");
      setDeleting(false);
    }
  };

  const tabs = [
    { href: "/settings/account", label: "Account" },
    { href: "/settings/subscription", label: "Subscription" },
    { href: "/settings/privacy", label: "Privacy & Data" },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="section-title">Settings</h1>
      <div className="flex gap-1 border-b border-warm-200">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab.href === "/settings/privacy"
                ? "text-warm-900 border-teal"
                : "text-warm-600 border-transparent hover:text-warm-900"
            }`}
            aria-current={tab.href === "/settings/privacy" ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <Card padding="lg">
        <h2 className="font-bold text-warm-900 mb-2">Export Your Data</h2>
        <p className="text-sm text-warm-600 mb-4">
          Download all your client, booking, and invoice data as a JSON file. This is your right under GDPR.
        </p>
        <Button onClick={handleExport} loading={exporting} variant="secondary">
          Export all data
        </Button>
      </Card>

      <Card padding="lg" className="border border-red-100">
        <h2 className="font-bold text-danger mb-2">Delete Account</h2>
        <p className="text-sm text-warm-600 mb-4">
          Permanently delete your account and all data. This cannot be undone.
        </p>
        <input
          type="text"
          placeholder='Type "DELETE" to confirm'
          value={confirmDelete}
          onChange={(e) => setConfirmDelete(e.target.value)}
          className="w-full border border-warm-200 rounded-xl px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-danger"
          aria-label='Type DELETE to confirm account deletion'
        />
        <Button variant="danger" onClick={handleDelete} loading={deleting} disabled={confirmDelete !== "DELETE"}>
          Delete my account permanently
        </Button>
      </Card>
    </div>
  );
}
