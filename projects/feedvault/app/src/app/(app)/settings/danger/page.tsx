"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "sonner";

export default function DangerZonePage() {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  const canDelete = confirmation === "DELETE";

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!canDelete) return;
    setLoading(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete account");
      toast.success("Account deleted. Goodbye.");
      router.push("/");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg space-y-8">
      <h2 className="text-lg font-medium text-gray-900">Danger Zone</h2>

      {/* Export before deleting */}
      <div className="rounded-xl border border-gray-200 p-5">
        <h3 className="font-medium text-gray-900 mb-2">Export your data first</h3>
        <p className="text-sm text-gray-600 mb-4">
          Before deleting your account, download a copy of all your data.
        </p>
        <a href="/api/export/data" download>
          <Button variant="secondary" size="sm" leftIcon={<Download className="h-4 w-4" />}>
            Download my data
          </Button>
        </a>
      </div>

      {/* Delete account */}
      <div className="rounded-xl border-2 border-rose-200 bg-rose-50 p-5">
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="h-5 w-5 text-rose-500 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Delete account</h3>
            <p className="text-sm text-rose-700">
              This will permanently delete your account and <strong>ALL</strong> your data including
              feeds, articles, bookmarks, and collections. This <strong>cannot be undone</strong>.
            </p>
          </div>
        </div>

        <form onSubmit={handleDelete} className="space-y-4">
          <Input
            label='Type "DELETE" to confirm'
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            placeholder="DELETE"
            error={confirmation.length > 0 && !canDelete ? 'Please type "DELETE" exactly' : undefined}
          />
          <Button
            type="submit"
            variant="danger"
            isLoading={loading}
            disabled={!canDelete}
            className="w-full"
          >
            Delete my account permanently
          </Button>
        </form>
      </div>
    </div>
  );
}
