"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { exportUserData, deleteAccount } from "@/app/actions/account";
import { clearConsent } from "@/lib/consent";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Download, Trash2, Cookie } from "lucide-react";

export default function PrivacySettingsPage() {
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  async function handleExport() {
    setExporting(true);
    setError("");

    const result = await exportUserData();
    setExporting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nestcircle-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setDeleting(true);
    setError("");

    const result = await deleteAccount();
    if (result.error) {
      setError(result.error);
      setDeleting(false);
      return;
    }

    await supabase.auth.signOut();
    router.push("/");
  }

  function handleResetCookies() {
    clearConsent();
    window.location.reload();
  }

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Privacy & Data</h2>

        {error && <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-medium text-gray-900">Cookie Preferences</h3>
              <p className="text-sm text-gray-500">Reset your cookie consent to see the banner again.</p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleResetCookies}>
              <Cookie className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-medium text-gray-900">Export Your Data</h3>
                <p className="text-sm text-gray-500">Download all your personal data as a JSON file.</p>
              </div>
              <Button variant="secondary" size="sm" onClick={handleExport} loading={exporting}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-semibold text-red-700">Danger Zone</h2>
        <p className="mb-4 text-sm text-gray-500">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>

        {confirmDelete ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="mb-3 text-sm font-medium text-red-800">
              Are you absolutely sure? All your data, posts, comments, and circle memberships will be permanently deleted.
            </p>
            <div className="flex gap-2">
              <Button variant="danger" size="sm" onClick={handleDelete} loading={deleting}>
                <Trash2 className="mr-2 h-4 w-4" />
                Yes, Delete My Account
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="danger" size="sm" onClick={handleDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Account
          </Button>
        )}
      </Card>
    </div>
  );
}
