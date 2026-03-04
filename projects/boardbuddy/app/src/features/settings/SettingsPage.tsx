import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/features/auth/AuthContext";
import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

function SettingsPage() {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleExportData() {
    if (!user) return;

    const { data: games } = await supabase
      .from("games")
      .select()
      .eq("created_by", user.id);

    const exportData = {
      exportDate: new Date().toISOString(),
      email: user.email,
      games: games ?? [],
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `boardbuddy-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDeleteAccount() {
    if (!user) return;
    setIsDeleting(true);

    await supabase.from("games").delete().eq("created_by", user.id);

    signOut();
    setShowDeleteConfirm(false);
    setIsDeleting(false);
    navigate("/");
  }

  return (
    <PageContainer narrow>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Settings</h1>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="mb-1 font-semibold text-slate-900">Account</h2>
          <p className="mb-3 text-sm text-slate-500">{user?.email}</p>
          <Button variant="secondary" size="sm" onClick={signOut}>
            Sign Out
          </Button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="mb-1 font-semibold text-slate-900">Your Data</h2>
          <p className="mb-3 text-sm text-slate-500">
            Export all your game history as a JSON file.
          </p>
          <Button variant="secondary" size="sm" onClick={handleExportData}>
            Export Data
          </Button>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <h2 className="mb-1 font-semibold text-red-900">Danger Zone</h2>
          <p className="mb-3 text-sm text-red-600">
            Permanently delete your account and all associated data. This cannot
            be undone.
          </p>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete Account
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete Account?"
        size="sm"
      >
        <p className="mb-4 text-sm text-slate-600">
          This will permanently delete your account and all game history. This
          cannot be undone.
        </p>
        <div className="flex gap-2 justify-end">
          <Button
            variant="secondary"
            onClick={() => setShowDeleteConfirm(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteAccount}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Everything"}
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
}

export default SettingsPage;
