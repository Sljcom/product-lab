"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

function DeleteAccount() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete account");
      window.location.href = "/";
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-danger">Danger Zone</h2>
      <Card className="border-red-200">
        <p className="mb-4 text-sm text-gray-600">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setShowConfirm(true)}>
          Delete My Account
        </Button>
      </Card>

      <Modal
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Delete Account?"
        size="sm"
      >
        <p className="mb-6 text-sm text-gray-600">
          This will permanently delete your account, all saved resumes, tailoring history, and personal data. This cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => setShowConfirm(false)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} loading={loading} className="flex-1">
            Yes, Delete Everything
          </Button>
        </div>
      </Modal>
    </section>
  );
}

export default DeleteAccount;
