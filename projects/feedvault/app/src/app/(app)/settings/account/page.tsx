import { createClient } from "@/lib/supabase/server";
import AccountForm from "./AccountForm";
import { Badge } from "@/components/ui/Badge";
import type { SubscriptionTier } from "@/types/common";

const tierVariant: Record<SubscriptionTier, "default" | "primary" | "success"> = {
  free: "default",
  plus: "primary",
  pro: "success",
};

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, subscription_tier")
    .eq("id", user!.id)
    .single();

  const tier = (profile?.subscription_tier ?? "free") as SubscriptionTier;

  return (
    <div className="max-w-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-medium text-gray-900">Account Settings</h2>
        <Badge variant={tierVariant[tier]} className="capitalize">{tier} plan</Badge>
      </div>

      <AccountForm
        initialDisplayName={profile?.display_name ?? ""}
        email={user?.email ?? ""}
      />
    </div>
  );
}
