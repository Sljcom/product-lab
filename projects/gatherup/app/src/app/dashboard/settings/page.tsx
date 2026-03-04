import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { ProfileForm } from "./ProfileForm";
import { DataExport } from "./DataExport";
import { DeleteAccount } from "./DeleteAccount";
import { CookieSettings } from "./CookieSettings";
import type { Profile } from "@/types/database";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const profile = data as Profile | null;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <ProfileForm
        name={profile?.name ?? user.user_metadata?.name ?? ""}
        email={profile?.email ?? user.email ?? ""}
      />

      <Card>
        <h2 className="text-lg font-semibold text-gray-900">Your Data</h2>
        <p className="mt-1 text-sm text-gray-500">
          Export or delete your account and all associated data.
        </p>
        <div className="mt-4 space-y-4">
          <DataExport />
          <div className="border-t pt-4">
            <DeleteAccount />
          </div>
        </div>
      </Card>

      <CookieSettings />
    </div>
  );
}
