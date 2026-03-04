import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { toast } from "@/lib/toast";

export function DeleteAccount() {
  const profile = useAuthStore((s) => s.profile);
  const { reset } = useAuthStore();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (confirmText !== "DELETE" || !profile) return;
    setIsDeleting(true);

    try {
      // Delete user data in order (respecting foreign keys)
      await supabase.from("sessions").delete().eq("user_id", profile.id);
      await supabase.from("card_progress").delete().eq("user_id", profile.id);
      await supabase.from("user_sprints").delete().eq("user_id", profile.id);
      await supabase.from("profiles").delete().eq("id", profile.id);

      // Sign out
      await supabase.auth.signOut();
      reset();
      toast("Account deleted", "info");
      navigate("/");
    } catch {
      toast("Failed to delete account. Please contact support.", "error");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <Card>
        <h2 className="mb-2 text-lg font-bold text-danger-500">
          Delete Account
        </h2>
        <p className="mb-4 text-sm text-gray-500">
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setShowModal(true)}>
          Delete My Account
        </Button>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Delete Account"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" />
            <p>
              This will permanently delete your profile, all progress, session
              history, and learning data. This cannot be undone.
            </p>
          </div>

          <Input
            label='Type "DELETE" to confirm'
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="DELETE"
          />

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              disabled={confirmText !== "DELETE"}
              isLoading={isDeleting}
              className="flex-1"
            >
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
