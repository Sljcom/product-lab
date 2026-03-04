import { useState } from "react";
import { ArrowLeft, AlertTriangle, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import Button from "@/components/ui/Button";

interface DeleteAccountProps {
  onBack: () => void;
}

function DeleteAccount({ onBack }: DeleteAccountProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const confirmPhrase = "delete my account";
  const canDelete = confirmText.toLowerCase() === confirmPhrase;

  const handleDelete = async () => {
    if (!canDelete || !user) return;
    setIsDeleting(true);
    setError(null);

    try {
      if (!DEMO_MODE) {
        // Delete all story nodes first (cascade might handle this but be explicit)
        const { data: stories } = await supabase
          .from("stories")
          .select("id")
          .eq("user_id", user.id);

        if (stories && stories.length > 0) {
          const storyIds = stories.map((s: { id: string }) => s.id);
          await supabase
            .from("story_nodes")
            .delete()
            .in("story_id", storyIds);

          await supabase
            .from("stories")
            .delete()
            .eq("user_id", user.id);
        }

        // Delete profile
        await supabase.from("profiles").delete().eq("id", user.id);

        // Sign out (auth.users record is deleted by Supabase admin triggers or manually)
        await supabase.auth.signOut();
      }

      logout();
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deletion failed. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-sepia hover:text-inkwell font-sans mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Settings
        </button>

        <h1
          className="text-3xl font-bold text-inkwell mb-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Delete Account
        </h1>
        <p className="text-sm text-sepia font-sans mb-8">
          This will permanently delete your account and all your stories.
        </p>

        {step === 1 && (
          <div className="rounded-2xl border border-rose/30 bg-cream p-6 shadow-card">
            <div className="flex items-start gap-4 mb-6">
              <div className="h-10 w-10 rounded-xl bg-rose/10 flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="h-5 w-5 text-rose" />
              </div>
              <div>
                <h2
                  className="font-bold text-inkwell mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  This cannot be undone
                </h2>
                <ul className="space-y-1">
                  {[
                    "All your stories will be permanently deleted",
                    "All story content and branches will be lost",
                    "Your account email and profile will be removed",
                    "Any shared story links will stop working",
                  ].map((item) => (
                    <li key={item} className="text-sm text-sepia font-sans">
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                size="md"
                onClick={onBack}
                className="flex-1 justify-center"
              >
                Keep my account
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setStep(2)}
                className="flex-1 justify-center border-rose/30 text-rose hover:bg-rose/5"
              >
                <Trash2 className="h-4 w-4" />
                Continue to delete
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="rounded-2xl border border-rose/30 bg-cream p-6 shadow-card">
            <p className="text-sm text-sepia font-sans mb-4">
              Type{" "}
              <strong className="text-inkwell">{confirmPhrase}</strong> to
              confirm:
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={confirmPhrase}
              className="w-full rounded-xl border border-aged bg-parchment px-4 py-3 text-sm text-inkwell font-sans placeholder:text-sepia-light focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20 mb-4"
            />

            {error && (
              <div className="mb-4 rounded-xl bg-rose/10 border border-rose/20 px-4 py-3">
                <p className="text-sm text-rose font-sans">{error}</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setStep(1);
                  setConfirmText("");
                }}
                className="flex-1 justify-center"
              >
                Cancel
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => void handleDelete()}
                disabled={!canDelete || isDeleting}
                className="flex-1 justify-center border-rose/30 text-rose hover:bg-rose/5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="h-4 w-4" />
                {isDeleting ? "Deleting..." : "Delete permanently"}
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default DeleteAccount;
