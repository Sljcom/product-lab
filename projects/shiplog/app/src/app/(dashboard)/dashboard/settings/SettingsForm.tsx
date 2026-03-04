"use client";

import { useState, useTransition } from "react";
import { Download, Trash2, AlertTriangle, Save, Loader2 } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  updateDisplayName,
  exportUserData,
  deleteAccount,
} from "@/lib/actions/account";
import type { Profile } from "@/lib/database.types";

interface SettingsFormProps {
  profile: Profile;
}

export function SettingsForm({ profile }: SettingsFormProps) {
  const [displayName, setDisplayName] = useState(profile.display_name);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function handleSaveName() {
    startTransition(async () => {
      try {
        await updateDisplayName(displayName);
        setMessage("Display name updated.");
        setTimeout(() => setMessage(null), 3000);
      } catch (err) {
        setMessage(
          err instanceof Error ? err.message : "Failed to update."
        );
      }
    });
  }

  function handleExport() {
    startTransition(async () => {
      try {
        const data = await exportUserData();
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `shiplog-data-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } catch {
        setMessage("Failed to export data.");
      }
    });
  }

  function handleDelete() {
    if (deleteConfirm !== profile.github_username) return;
    startTransition(async () => {
      await deleteAccount();
    });
  }

  return (
    <>
      {/* Profile */}
      <Card>
        <CardTitle>Profile</CardTitle>
        <div className="mt-4 space-y-4">
          <div className="flex items-center gap-4">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.display_name}
                className="h-16 w-16 rounded-full"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-brand-100 dark:bg-brand-500/20" />
            )}
            <div>
              <p className="font-medium text-slate-900 dark:text-white">
                {profile.display_name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                @{profile.github_username}
              </p>
            </div>
          </div>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <Input
                id="display-name"
                label="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleSaveName}
              disabled={
                isPending || displayName === profile.display_name
              }
              className="gap-1.5"
            >
              {isPending ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Save
            </Button>
          </div>
          {message && (
            <p className="text-sm text-accent-600 dark:text-accent-400">
              {message}
            </p>
          )}
        </div>
      </Card>

      {/* Data export (GDPR) */}
      <Card>
        <CardTitle>Export Your Data</CardTitle>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Download all your data including projects, releases, entries, and
          subscriber lists in JSON format.
        </p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-4 gap-1.5"
          onClick={handleExport}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Download size={14} />
          )}
          Export Data (JSON)
        </Button>
      </Card>

      {/* Danger zone (GDPR — delete account) */}
      <Card className="border-danger-200 dark:border-danger-500/30">
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-danger-500" />
          <CardTitle className="text-danger-600 dark:text-danger-400">
            Danger Zone
          </CardTitle>
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Permanently delete your account and all associated data. This
          action cannot be undone.
        </p>
        <Button
          variant="danger"
          size="sm"
          className="mt-4 gap-1.5"
          onClick={() => setShowDeleteModal(true)}
        >
          <Trash2 size={14} />
          Delete Account
        </Button>
      </Card>

      {/* Delete confirmation modal */}
      <Modal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteConfirm("");
        }}
        title="Delete Account"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            This will permanently delete your account, all projects, releases,
            and public changelog pages. This cannot be undone.
          </p>
          <Input
            label={`Type "${profile.github_username}" to confirm`}
            value={deleteConfirm}
            onChange={(e) => setDeleteConfirm(e.target.value)}
            placeholder={profile.github_username}
          />
          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setShowDeleteModal(false);
                setDeleteConfirm("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              disabled={
                deleteConfirm !== profile.github_username || isPending
              }
              onClick={handleDelete}
              className="gap-1.5"
            >
              {isPending && (
                <Loader2 size={14} className="animate-spin" />
              )}
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
