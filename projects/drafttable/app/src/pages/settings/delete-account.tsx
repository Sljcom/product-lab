import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";

function DeleteAccount() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!user) return;
    setIsDeleting(true);
    try {
      const { data: campaigns } = await supabase
        .from("campaigns")
        .select("id")
        .eq("user_id", user.id);

      if (campaigns) {
        const ids = campaigns.map((c) => c.id as string);
        if (ids.length > 0) {
          await supabase.from("npcs").delete().in("campaign_id", ids);
          await supabase.from("encounters").delete().in("campaign_id", ids);
          await supabase.from("loot_tables").delete().in("campaign_id", ids);
          await supabase
            .from("session_recaps")
            .delete()
            .in("campaign_id", ids);
          await supabase.from("campaigns").delete().eq("user_id", user.id);
        }
      }
      await supabase.from("profiles").delete().eq("id", user.id);
      await supabase.auth.signOut();
      clear();
      navigate("/");
    } catch {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Card padding="lg" className="border-red-200">
        <h2 className="mb-2 text-lg font-semibold text-red-600">
          Delete Account
        </h2>
        <p className="mb-4 text-sm text-surface-500">
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setShowModal(true)}>
          <Trash2 className="size-4" />
          Delete My Account
        </Button>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Delete Account"
      >
        <p className="mb-4 text-surface-600">
          This will permanently delete your account and all data including
          campaigns, NPCs, encounters, loot tables, and session recaps. This
          cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => void handleDelete()}
            loading={isDeleting}
          >
            Delete Everything
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default DeleteAccount;
