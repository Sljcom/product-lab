import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Download, Trash2, LogOut } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/features/auth/AuthProvider";
import { useSavedKits } from "@/features/saved-kits/useSavedKits";
import { supabase } from "@/lib/supabase";

export function SettingsPage() {
  const { user, isPro, signOut } = useAuth();
  const { query } = useSavedKits();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleExportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      email: user?.email,
      brandKits: query.data ?? [],
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `palette-snap-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    setIsDeleting(true);
    setDeleteError(null);

    try {
      // Delete all brand kits (RLS handles this, but we do it explicitly)
      await supabase.from("brand_kits").delete().eq("user_id", user.id);
      await supabase.from("profiles").delete().eq("id", user.id);
      // Sign out — Supabase admin deletion would be done via edge function in production
      await signOut();
    } catch (e) {
      setDeleteError("Failed to delete account. Please contact support.");
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Account Settings — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        <nav className="border-b border-fog bg-white">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
            <Logo className="text-lg h-7" />
            <Link
              to="/dashboard"
              className="text-sm font-medium text-ash hover:text-obsidian transition-colors"
            >
              Back to Dashboard
            </Link>
          </div>
        </nav>

        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 space-y-6">
          <h1 className="font-serif text-3xl text-obsidian">Account Settings</h1>

          {/* Account info */}
          <div className="rounded-2xl border border-fog bg-white p-6">
            <h2 className="mb-4 font-medium text-obsidian">Account</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ash mb-1">Email</p>
                <p className="text-obsidian">{user?.email}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ash mb-1">Plan</p>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isPro
                        ? "bg-golden-100 text-golden-700"
                        : "bg-fog text-ash"
                    }`}
                  >
                    {isPro ? "Pro" : "Free"}
                  </span>
                  {!isPro && (
                    <Link
                      to="/pricing"
                      className="text-sm text-plum-700 hover:text-plum-900 hover:underline"
                    >
                      Upgrade to Pro
                    </Link>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ash mb-1">Saved kits</p>
                <p className="text-obsidian">{query.data?.length ?? 0}</p>
              </div>
            </div>
          </div>

          {/* Data management */}
          <div className="rounded-2xl border border-fog bg-white p-6">
            <h2 className="mb-4 font-medium text-obsidian">Your Data</h2>
            <p className="mb-4 text-sm text-ash leading-relaxed">
              You can export all your saved brand kits as a JSON file, or permanently delete your account and all associated data.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleExportData}
                disabled={query.isLoading}
                className="flex items-center justify-center gap-2 rounded-xl border border-fog bg-canvas px-4 py-2.5 text-sm font-medium text-obsidian hover:border-plum-200 hover:bg-plum-50 transition-colors"
              >
                <Download size={14} />
                Export my data (JSON)
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center justify-center gap-2 rounded-xl border border-coral-200 bg-coral-50 px-4 py-2.5 text-sm font-medium text-coral-600 hover:bg-coral-100 transition-colors"
              >
                <Trash2 size={14} />
                Delete account
              </button>
            </div>
          </div>

          {/* Sign out */}
          <div className="rounded-2xl border border-fog bg-white p-6">
            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 text-sm font-medium text-ash hover:text-obsidian transition-colors"
            >
              <LogOut size={14} />
              Sign out of all devices
            </button>
          </div>
        </main>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="mb-2 font-serif text-xl text-obsidian">Delete account?</h3>
            <p className="mb-4 text-sm text-ash">
              This will permanently delete your account and all {query.data?.length ?? 0} saved brand kits. This cannot be undone.
            </p>
            {deleteError && (
              <p className="mb-3 text-sm text-coral-500">{deleteError}</p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-fog py-2.5 text-sm font-medium text-obsidian hover:bg-fog transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="flex-1 rounded-xl bg-coral-500 py-2.5 text-sm font-medium text-white hover:bg-coral-600 transition-colors disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Yes, delete everything"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
