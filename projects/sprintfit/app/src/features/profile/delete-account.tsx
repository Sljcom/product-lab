"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/features/auth/use-auth";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function DeleteAccount() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const supabase = createClient();

  async function handleDelete(e: FormEvent) {
    e.preventDefault();
    if (confirmText !== "DELETE" || !user) return;

    setIsDeleting(true);

    try {
      // Delete user data in order
      await supabase.from("reactions").delete().eq("user_id", user.id);
      await supabase.from("activity_logs").delete().eq("user_id", user.id);
      await supabase.from("challenge_participants").delete().eq("user_id", user.id);
      await supabase.from("notifications").delete().eq("user_id", user.id);
      await supabase.from("user_badges").delete().eq("user_id", user.id);
      await supabase.from("cookie_consents").delete().eq("user_id", user.id);
      await supabase.from("profiles").delete().eq("id", user.id);

      await supabase.auth.signOut();
      router.push("/");
      showToast("Account deleted successfully");
    } catch {
      showToast("Failed to delete account. Please contact support.", "error");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="rounded-lg border border-red-200 p-4 dark:border-red-900">
      <h3 className="font-medium text-red-700 dark:text-red-400">Delete Account</h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Permanently delete your account and all associated data. This action cannot be
        undone.
      </p>

      {!showConfirm ? (
        <Button
          variant="danger"
          size="sm"
          className="mt-3"
          onClick={() => setShowConfirm(true)}
        >
          Delete My Account
        </Button>
      ) : (
        <form onSubmit={handleDelete} className="mt-3 space-y-3">
          <Input
            label='Type "DELETE" to confirm'
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="DELETE"
          />
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setShowConfirm(false);
                setConfirmText("");
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="danger"
              size="sm"
              disabled={confirmText !== "DELETE"}
              isLoading={isDeleting}
            >
              Permanently Delete
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
