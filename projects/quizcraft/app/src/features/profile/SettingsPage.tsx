import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import { supabase } from "@/lib/supabase";
import { clearConsent } from "@/lib/consent";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

function SettingsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);

  async function handleExportData() {
    if (!user) return;
    setExporting(true);

    const [profileRes, decksRes, answersRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("decks").select("*, questions(*)").eq("owner_id", user.id),
      supabase.from("game_answers").select("*").eq("player_id", user.id),
    ]);

    const exportData = {
      exportDate: new Date().toISOString(),
      profile: profileRes.data,
      decks: decksRes.data,
      gameAnswers: answersRes.data,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quizcraft-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(false);
  }

  async function handleDeleteAccount() {
    if (!user) return;
    setDeleting(true);

    // Delete user data in order
    await supabase.from("game_answers").delete().eq("player_id", user.id);
    await supabase.from("game_players").delete().eq("user_id", user.id);
    await supabase.from("questions").delete().in(
      "deck_id",
      (await supabase.from("decks").select("id").eq("owner_id", user.id)).data?.map((d) => d.id) ?? [],
    );
    await supabase.from("decks").delete().eq("owner_id", user.id);
    await supabase.from("profiles").delete().eq("id", user.id);

    await signOut();
    navigate("/");
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Account Settings
        </h1>

        <Card className="mb-6">
          <h2 className="mb-2 font-semibold text-gray-900">Export Your Data</h2>
          <p className="mb-4 text-sm text-gray-600">
            Download all your data including profile, quiz decks, and game
            history as a JSON file.
          </p>
          <Button
            variant="secondary"
            onClick={handleExportData}
            loading={exporting}
          >
            Export Data
          </Button>
        </Card>

        <Card className="mb-6">
          <h2 className="mb-2 font-semibold text-gray-900">Cookie Preferences</h2>
          <p className="mb-4 text-sm text-gray-600">
            Manage your cookie consent preferences.
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              clearConsent();
              window.location.reload();
            }}
          >
            Reset Cookie Preferences
          </Button>
        </Card>

        <Card className="border-red-200">
          <h2 className="mb-2 font-semibold text-red-600">Danger Zone</h2>
          <p className="mb-4 text-sm text-gray-600">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
            Delete Account
          </Button>
        </Card>

        <Modal
          open={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Delete Account"
          size="sm"
        >
          <p className="mb-6 text-gray-600">
            Are you sure you want to delete your account? All your quiz decks,
            game history, and profile data will be permanently removed.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              variant="ghost"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteAccount}
              loading={deleting}
            >
              Delete Everything
            </Button>
          </div>
        </Modal>
      </div>
    </PageLayout>
  );
}

export default SettingsPage;
