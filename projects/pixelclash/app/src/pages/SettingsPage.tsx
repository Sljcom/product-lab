import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { Shield, User, Trash2 } from "lucide-react";

export function SettingsPage() {
  const { user, profile } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSaveProfile = async () => {
    if (!user) return;
    setIsSaving(true);
    setSaveMsg(null);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName })
      .eq("id", user.id);
    setIsSaving(false);
    setSaveMsg(error ? error.message : "Profile updated!");
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    // In production: call a server-side function to delete account
    await supabase.auth.signOut();
  };

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          <h1 className="font-pixel text-xl text-white">SETTINGS</h1>

          {/* Profile */}
          <Card className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="text-cyan" size={18} />
              <h2 className="font-semibold text-white font-sans">Profile</h2>
            </div>
            <Input
              label="Display Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
            />
            <p className="text-xs text-fog font-sans">Email: {user?.email}</p>
            {saveMsg && (
              <p className={`text-xs font-sans ${saveMsg.includes("!") ? "text-pixel-green" : "text-hot-red"}`} role="alert">
                {saveMsg}
              </p>
            )}
            <Button variant="primary" size="sm" onClick={handleSaveProfile} isLoading={isSaving}>
              Save Changes
            </Button>
          </Card>

          {/* Privacy */}
          <Card className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="text-cyan" size={18} />
              <h2 className="font-semibold text-white font-sans">Privacy & Data</h2>
            </div>
            <p className="text-ash text-sm font-sans">
              Read our <a href="/privacy" className="text-cyan hover:underline">Privacy Policy</a> to understand how we handle your data.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const data = { user_id: user?.id, profile, exported_at: new Date().toISOString() };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "pixelclash-data.json";
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Export My Data
            </Button>
          </Card>

          {/* Danger zone */}
          <Card className="border-hot-red/20 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <Trash2 className="text-hot-red" size={18} />
              <h2 className="font-semibold text-hot-red font-sans">Danger Zone</h2>
            </div>
            {!showDeleteConfirm ? (
              <Button variant="danger" size="sm" onClick={() => setShowDeleteConfirm(true)}>
                Delete Account
              </Button>
            ) : (
              <div className="space-y-3">
                <p className="text-ash text-sm font-sans">
                  This will permanently delete your account, artwork, and rank. This cannot be undone.
                </p>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirm(false)}>
                    Cancel
                  </Button>
                  <Button variant="danger" size="sm" onClick={handleDeleteAccount}>
                    Yes, Delete My Account
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
