import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Shield,
  Download,
  Trash2,
  LogOut,
  Cookie,
  CreditCard,
} from "lucide-react";
import { useAuth } from "@/features/auth/useAuth";
import { supabase } from "@/lib/supabase";
import { clearConsent, getConsent } from "@/lib/consent";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";

function SettingsPage() {
  const navigate = useNavigate();
  const { user, profile, isPremium, signOut } = useAuth();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  async function handleExportData() {
    if (!user) return;
    setExportLoading(true);
    try {
      const { data: entries } = await supabase
        .from("entries")
        .select("*")
        .eq("user_id", user.id);

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      const exportData = {
        exportDate: new Date().toISOString(),
        profile: profileData,
        entries: entries ?? [],
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `voicejournal-export-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExportLoading(false);
    }
  }

  async function handleDeleteAccount() {
    if (!user) return;
    setDeleteLoading(true);
    try {
      await supabase.from("entries").delete().eq("user_id", user.id);
      await supabase.from("profiles").delete().eq("id", user.id);
      await signOut();
      navigate("/");
    } finally {
      setDeleteLoading(false);
    }
  }

  function handleResetCookies() {
    clearConsent();
    window.location.reload();
  }

  const consent = getConsent();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold text-gray-900">Settings</h1>

      <Card>
        <div className="flex items-center gap-3 mb-3">
          <User className="size-5 text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-700">Account</h2>
        </div>
        <div className="flex flex-col gap-2 text-sm text-gray-600">
          <p>
            <span className="text-gray-400">Name:</span>{" "}
            {profile?.display_name ?? "Not set"}
          </p>
          <p>
            <span className="text-gray-400">Email:</span> {user?.email}
          </p>
          <p>
            <span className="text-gray-400">Plan:</span>{" "}
            {isPremium ? (
              <span className="font-medium text-indigo-600">Premium</span>
            ) : (
              <span>Free</span>
            )}
          </p>
        </div>
        {!isPremium && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate("/upgrade")}
          >
            <CreditCard className="mr-1 size-4" />
            Upgrade to Premium
          </Button>
        )}
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-3">
          <Cookie className="size-5 text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-700">
            Cookie Preferences
          </h2>
        </div>
        <div className="flex flex-col gap-2 text-sm text-gray-600">
          <p>
            <span className="text-gray-400">Analytics:</span>{" "}
            {consent?.analytics ? "Accepted" : "Rejected"}
          </p>
          <p>
            <span className="text-gray-400">Functional:</span>{" "}
            {consent?.functional ? "Accepted" : "Rejected"}
          </p>
          <p>
            <span className="text-gray-400">Last updated:</span>{" "}
            {consent?.timestamp
              ? new Date(consent.timestamp).toLocaleDateString()
              : "Not set"}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={handleResetCookies}>
          Reset Cookie Preferences
        </Button>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-3">
          <Shield className="size-5 text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-700">Privacy</h2>
        </div>
        <div className="flex flex-col gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void handleExportData()}
            loading={exportLoading}
          >
            <Download className="mr-1 size-4" />
            Export My Data (JSON)
          </Button>
          <a
            href="/privacy"
            className="text-sm text-indigo-600 hover:text-indigo-500"
          >
            View Privacy Policy
          </a>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowDeleteModal(true)}
          >
            <Trash2 className="mr-1 size-4" />
            Delete My Account
          </Button>
        </div>
      </Card>

      <Card>
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onClick={() => void signOut().then(() => navigate("/"))}
        >
          <LogOut className="mr-1 size-4" />
          Sign Out
        </Button>
      </Card>

      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
      >
        <p className="text-sm text-gray-600">
          This will permanently delete your account and all journal entries.
          This action cannot be undone.
        </p>
        <p className="mt-2 text-sm font-medium text-red-600">
          We recommend exporting your data first.
        </p>
        <div className="mt-4 flex gap-2 justify-end">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => void handleDeleteAccount()}
            loading={deleteLoading}
          >
            Delete Everything
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default SettingsPage;
