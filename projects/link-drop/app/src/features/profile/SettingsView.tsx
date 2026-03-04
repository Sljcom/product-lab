import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Trash2, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useDrops } from "@/hooks/useDrops";
import { DEMO_LINKS } from "@/lib/demo-data";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

export function SettingsView() {
  const { user, profile, signOut } = useAuth();
  const { data: drops } = useDrops(user?.id);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [saved, setSaved] = useState(false);

  function handleExport() {
    const exportData = {
      exportDate: new Date().toISOString(),
      profile,
      drops: drops ?? [],
      links: Object.values(DEMO_LINKS).flat(),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `linkdrop-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleDelete() {
    if (deleteConfirm !== "DELETE") return;
    void signOut();
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-2xl"
    >
      <h1 className="font-heading text-2xl font-bold text-text-primary mb-6">
        Settings
      </h1>

      {/* Account info */}
      <Card className="p-5 mb-4">
        <h2 className="font-heading text-base font-semibold text-text-primary mb-4">
          Account
        </h2>
        <div className="flex flex-col gap-4">
          <Input
            label="Display Name"
            defaultValue={profile?.display_name ?? ""}
            placeholder="Your name"
            autoComplete="name"
          />
          <Input
            label="Email"
            defaultValue={user?.email ?? ""}
            placeholder="you@example.com"
            disabled
            autoComplete="email"
          />
          <Input
            label="Bio"
            defaultValue={profile?.bio ?? ""}
            placeholder="A short bio"
          />
          <Button onClick={handleSave} className="self-start">
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        </div>
      </Card>

      {/* Data export */}
      <Card className="p-5 mb-4">
        <div className="flex items-start gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary-100">
            <Download className="size-5 text-primary-600" />
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-base font-semibold text-text-primary">
              Export Your Data
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Download all your Drops, links, and tags as a JSON file.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={handleExport}
            >
              <Download className="size-4" />
              Export Data
            </Button>
          </div>
        </div>
      </Card>

      {/* Privacy */}
      <Card className="p-5 mb-4">
        <div className="flex items-start gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-surface-alt">
            <Shield className="size-5 text-text-secondary" />
          </div>
          <div>
            <h2 className="font-heading text-base font-semibold text-text-primary">
              Privacy
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Review our{" "}
              <a
                href="/privacy"
                className="text-primary-500 hover:underline"
              >
                privacy policy
              </a>{" "}
              to learn how we handle your data.
            </p>
          </div>
        </div>
      </Card>

      {/* Delete account */}
      <Card className="border-error/30 p-5">
        <div className="flex items-start gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-coral-50">
            <Trash2 className="size-5 text-error" />
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-base font-semibold text-error">
              Delete Account
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              This will permanently delete your account and all your data. This
              action cannot be undone.
            </p>
            <div className="mt-3 flex items-end gap-2">
              <Input
                label="Type DELETE to confirm"
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                placeholder="DELETE"
              />
              <Button
                variant="danger"
                size="sm"
                disabled={deleteConfirm !== "DELETE"}
                onClick={handleDelete}
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
