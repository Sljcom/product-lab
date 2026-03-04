"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Download, Trash2, AlertTriangle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function PrivacySettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleExport() {
    setExporting(true);
    try {
      const res = await fetch("/api/export/data");
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tipjarpro-data.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setMessage("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  async function handleDelete() {
    if (deleteConfirm !== "DELETE") return;
    setDeleting(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await supabase.auth.signOut();
      router.push("/");
    } catch {
      setMessage("Account deletion failed. Please contact support.");
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-900">Privacy & Data</h1>
        <p className="text-slate-500 text-sm mt-1">Export or delete your TipJar Pro data</p>
      </div>

      {message && (
        <div role="alert" className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 bg-red-50">
          {message}
        </div>
      )}

      <Card className="mb-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
            <Download size={18} className="text-indigo-600" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-slate-900">Export your data</h2>
            <p className="text-sm text-slate-500 mt-1">
              Download a JSON file containing all your data — profile, tiers, posts, tips, and subscribers.
            </p>
            <Button
              variant="secondary"
              onClick={handleExport}
              loading={exporting}
              className="mt-4"
            >
              <Download size={14} aria-hidden="true" />
              Download data export
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-red-100">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
            <AlertTriangle size={18} className="text-red-500" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-red-900">Delete account</h2>
            <p className="text-sm text-red-700 mt-1">
              Permanently delete your TipJar Pro account and all associated data — your page, tiers, posts, and analytics. This cannot be undone.
            </p>
            <p className="text-sm text-red-600 font-medium mt-3 mb-1">
              Note: Active subscriber payments will need to be cancelled separately in Stripe.
            </p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Type <strong>DELETE</strong> to confirm
                </label>
                <input
                  type="text"
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  placeholder="DELETE"
                  className="px-3 py-2 border border-red-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-full max-w-xs"
                />
              </div>
              <Button
                variant="danger"
                onClick={handleDelete}
                loading={deleting}
                disabled={deleteConfirm !== "DELETE"}
                className="flex items-center gap-2"
              >
                <Trash2 size={14} aria-hidden="true" />
                Delete my account
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
