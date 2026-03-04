import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import type { Profile } from "@/types/database";

function ProfilePage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      if (error) throw error;
      return data as Profile;
    },
    enabled: !!user,
  });

  const [displayName, setDisplayName] = useState("");
  const [saved, setSaved] = useState(false);

  const updateProfile = useMutation({
    mutationFn: async (name: string) => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase
        .from("profiles")
        .update({ display_name: name })
        .eq("id", user.id);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
  });

  if (isLoading) {
    return (
      <PageLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Profile</h1>

        <Card className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Your Info
          </h2>
          <div className="flex flex-col gap-4">
            <Input
              label="Display Name"
              defaultValue={profile?.display_name ?? ""}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <Input label="Email" value={user?.email ?? ""} disabled />
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                loading={updateProfile.isPending}
                onClick={() =>
                  updateProfile.mutate(displayName || profile?.display_name || "")
                }
              >
                Save Changes
              </Button>
              {saved && (
                <span className="text-sm text-green-600">Saved!</span>
              )}
            </div>
          </div>
        </Card>

        {profile && (
          <Card className="mb-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Stats</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-violet-600">
                  {profile.games_played}
                </p>
                <p className="text-sm text-gray-500">Games</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {profile.games_won}
                </p>
                <p className="text-sm text-gray-500">Wins</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">
                  {profile.total_score.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Total Score</p>
              </div>
            </div>
          </Card>
        )}

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Account Settings
          </h2>
          <p className="mb-4 text-sm text-gray-600">
            Manage data export, cookie preferences, and account deletion.
          </p>
          <Link to="/settings">
            <Button variant="secondary" size="sm">
              Go to Account Settings
            </Button>
          </Link>
        </Card>
      </div>
    </PageLayout>
  );
}

export default ProfilePage;
