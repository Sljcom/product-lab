import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/core/supabase/client";
import { useAuth } from "@/core/auth/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { PageContainer } from "@/components/layout/PageContainer";

export function DeleteAccountPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (confirmText !== "DELETE" || !user) return;

    setLoading(true);
    setError(null);

    try {
      // Delete user's data (activities, tasks, expenses, trip memberships)
      await supabase.from("activities").delete().eq("created_by", user.id);
      await supabase.from("tasks").delete().eq("created_by", user.id);
      await supabase.from("expenses").delete().eq("paid_by", user.id);
      await supabase.from("trip_members").delete().eq("user_id", user.id);
      await supabase.from("votes").delete().eq("user_id", user.id);

      await signOut();
      navigate("/");
    } catch {
      setError("Failed to delete account. Please contact support.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Delete Account</h1>
      <Card className="p-6">
        <div className="space-y-4">
          <div className="rounded-lg bg-red-50 p-4">
            <p className="text-sm font-medium text-red-800">
              This action is permanent and cannot be undone.
            </p>
            <p className="mt-1 text-sm text-red-700">
              All your trips, activities, tasks, and expenses will be permanently deleted.
            </p>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <Input
            label='Type "DELETE" to confirm'
            placeholder="DELETE"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
          />

          <Button
            variant="destructive"
            fullWidth
            disabled={confirmText !== "DELETE"}
            loading={loading}
            onClick={handleDelete}
          >
            Permanently Delete My Account
          </Button>
        </div>
      </Card>
    </PageContainer>
  );
}
