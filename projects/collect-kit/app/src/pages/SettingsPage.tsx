import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Download, Trash2, Shield, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useAuthStore } from "@/stores/useAuthStore";
import { useCollection } from "@/hooks/useCollection";
import { useWishlist } from "@/hooks/useWishlist";
import { DEMO_MODE } from "@/lib/supabase";
import { clearConsent } from "@/lib/consent";
import { useNavigate } from "react-router-dom";

export function SettingsPage() {
  const { profile, updateProfile, logout } = useAuthStore();
  const { data: items } = useCollection();
  const { data: wishlist } = useWishlist();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const handleExport = () => {
    const exportData = {
      exportDate: new Date().toISOString(),
      profile,
      collection: items ?? [],
      wishlist: wishlist ?? [],
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `collectkit-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = () => {
    clearConsent();
    logout();
    navigate("/");
  };

  return (
    <motion.div
      className="mx-auto max-w-xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Settings className="h-6 w-6 text-amber" strokeWidth={1.5} />
        <h1 className="font-heading text-2xl font-bold text-ivory">Settings</h1>
      </div>

      {/* Profile section */}
      <section className="rounded-card border border-border bg-surface p-5 mb-4">
        <h2 className="font-heading text-base font-semibold text-ivory mb-4">Profile</h2>
        <div className="space-y-3">
          <Input
            label="Display Name"
            value={profile?.display_name ?? ""}
            onChange={(e) => updateProfile({ display_name: e.target.value })}
          />
          <Input
            label="Username"
            value={profile?.username ?? ""}
            disabled
            helperText="Username cannot be changed"
          />
          <div>
            <label className="block text-sm font-medium text-ash mb-1.5">Bio</label>
            <textarea
              value={profile?.bio ?? ""}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              rows={3}
              className="w-full rounded-input border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-ivory placeholder:text-graphite focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors resize-none"
              placeholder="Tell others about your collection..."
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-ivory">Public Collection</p>
              <p className="text-xs text-graphite">Allow others to see your collection</p>
            </div>
            <button
              onClick={() => updateProfile({ collection_public: !profile?.collection_public })}
              className="flex items-center gap-2 rounded-button border border-border px-3 py-1.5 text-sm text-ash hover:text-ivory transition-colors"
            >
              {profile?.collection_public ? (
                <><Eye className="h-4 w-4" /> Public</>
              ) : (
                <><EyeOff className="h-4 w-4" /> Private</>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Cookie preferences */}
      <section className="rounded-card border border-border bg-surface p-5 mb-4">
        <h2 className="font-heading text-base font-semibold text-ivory mb-2">
          <Shield className="inline h-4 w-4 mr-1.5 text-amber" />
          Cookie Preferences
        </h2>
        <p className="text-sm text-ash mb-3">
          You can reset your cookie preferences at any time.
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            clearConsent();
            window.location.reload();
          }}
        >
          Reset Cookie Preferences
        </Button>
      </section>

      {/* Data export */}
      <section className="rounded-card border border-border bg-surface p-5 mb-4">
        <h2 className="font-heading text-base font-semibold text-ivory mb-2">Export Data</h2>
        <p className="text-sm text-ash mb-3">
          Download all your collection data as a JSON file.
        </p>
        <Button variant="secondary" size="sm" onClick={handleExport}>
          <Download className="h-4 w-4" />
          Export as JSON
        </Button>
      </section>

      {/* Danger zone */}
      <section className="rounded-card border border-rose/30 bg-rose-dim p-5">
        <h2 className="font-heading text-base font-semibold text-rose mb-2">Danger Zone</h2>
        <p className="text-sm text-ash mb-3">
          Permanently delete your account and all collection data. This cannot be undone.
        </p>
        <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
          <Trash2 className="h-4 w-4" />
          Delete Account
        </Button>
      </section>

      {/* Delete confirmation modal */}
      <Modal open={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Account">
        <p className="text-sm text-ash mb-4">
          This will permanently delete your account, collection, wishlist, and all associated data.
          Type <strong className="text-rose">DELETE</strong> to confirm.
        </p>
        <Input
          value={deleteConfirm}
          onChange={(e) => setDeleteConfirm(e.target.value)}
          placeholder="Type DELETE to confirm"
        />
        <div className="flex gap-3 mt-4">
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1">
            Cancel
          </Button>
          <Button
            variant="danger"
            disabled={deleteConfirm !== "DELETE"}
            onClick={handleDeleteAccount}
            className="flex-1"
          >
            Delete Forever
          </Button>
        </div>
      </Modal>

      {DEMO_MODE && (
        <p className="mt-4 rounded-lg border border-amber/20 bg-amber-dim p-3 text-center text-xs text-amber">
          Demo mode: Changes are not persisted between sessions.
        </p>
      )}
    </motion.div>
  );
}
