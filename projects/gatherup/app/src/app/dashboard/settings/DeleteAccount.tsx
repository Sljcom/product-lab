"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { deleteAccount } from "@/actions/account";

export function DeleteAccount() {
  const [showModal, setShowModal] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (confirmation !== "DELETE") return;
    setLoading(true);
    await deleteAccount();
  }

  return (
    <>
      <div>
        <h3 className="text-sm font-medium text-red-700">Delete Account</h3>
        <p className="mt-1 text-sm text-gray-500">
          Permanently delete your account and all events, RSVPs, and data. This
          cannot be undone.
        </p>
        <Button
          variant="danger"
          className="mt-2"
          onClick={() => setShowModal(true)}
        >
          Delete My Account
        </Button>
      </div>

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            This will permanently delete your account and all associated data
            including events, RSVPs, potluck items, and updates. This action
            cannot be undone.
          </p>
          <Input
            label='Type "DELETE" to confirm'
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            placeholder="DELETE"
          />
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              disabled={confirmation !== "DELETE"}
              loading={loading}
              onClick={handleDelete}
            >
              Delete Forever
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
