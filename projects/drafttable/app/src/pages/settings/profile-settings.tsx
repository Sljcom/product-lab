import { useAuthStore } from "@/stores/auth-store";
import { Card } from "@/components/ui/card";

function ProfileSettings() {
  const user = useAuthStore((s) => s.user);
  const profile = useAuthStore((s) => s.profile);

  return (
    <Card padding="lg">
      <h2 className="mb-4 text-lg font-semibold text-surface-900">
        Profile Information
      </h2>
      <div className="space-y-3">
        <div>
          <label className="text-sm font-medium text-surface-500">Email</label>
          <p className="text-surface-900">{user?.email ?? "—"}</p>
        </div>
        <div>
          <label className="text-sm font-medium text-surface-500">
            Display Name
          </label>
          <p className="text-surface-900">
            {profile?.display_name ?? "Not set"}
          </p>
        </div>
        <div>
          <label className="text-sm font-medium text-surface-500">
            Subscription
          </label>
          <p className="text-surface-900 capitalize">
            {profile?.subscription_tier ?? "Free"} Plan
          </p>
        </div>
        <div>
          <label className="text-sm font-medium text-surface-500">
            Member Since
          </label>
          <p className="text-surface-900">
            {profile?.created_at
              ? new Date(profile.created_at).toLocaleDateString()
              : "—"}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default ProfileSettings;
