import { useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { supabase } from "@/lib/supabase";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "@/lib/toast";
import { useAuth } from "@/features/auth/useAuth";

export function ProfileSettings() {
  const profile = useAuthStore((s) => s.profile);
  const user = useAuthStore((s) => s.user);
  const { signOut } = useAuth();
  const [displayName, setDisplayName] = useState(
    profile?.display_name ?? ""
  );
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    if (!profile) return;
    setIsSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName.trim() })
      .eq("id", profile.id);
    setIsSaving(false);

    if (error) {
      toast("Failed to update profile", "error");
    } else {
      toast("Profile updated", "success");
    }
  }

  return (
    <Card>
      <h2 className="mb-4 text-lg font-bold text-gray-900">Profile</h2>
      <div className="flex flex-col gap-4">
        <Input
          label="Display Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <Input
          label="Email"
          value={user?.email ?? ""}
          disabled
        />
        <div className="flex gap-3">
          <Button onClick={handleSave} isLoading={isSaving}>
            Save Changes
          </Button>
          <Button variant="secondary" onClick={signOut}>
            Log Out
          </Button>
        </div>
      </div>
    </Card>
  );
}
