import { useState } from "react";
import { Cloud, HardDrive } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useBeatStore } from "@/stores/beat-store";
import { useAuthStore } from "@/stores/auth-store";
import { useUiStore } from "@/stores/ui-store";
import { MAX_GUEST_SAVES } from "@/lib/constants";
import { saveBeat } from "@/lib/beats-api";
import { isSupabaseConfigured } from "@/lib/supabase";

function SaveModal() {
  const { activeModal, closeModal, addToast } = useUiStore();
  const { currentBeatName, localBeats, currentBeatId, saveBeatLocally, pattern, bpm, kitId } =
    useBeatStore();
  const user = useAuthStore((s) => s.user);

  const [name, setName] = useState(currentBeatName || "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const isOpen = activeModal === "save";
  const isNewBeat = !currentBeatId;
  const savesRemaining = MAX_GUEST_SAVES - localBeats.length;
  const isAuthenticated = !!user;
  const canCloudSave = isAuthenticated && isSupabaseConfigured();

  async function handleSave() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Give your beat a name");
      return;
    }
    if (trimmed.length > 100) {
      setError("Name must be 100 characters or less");
      return;
    }

    if (canCloudSave) {
      // Cloud save for authenticated users
      setIsSaving(true);
      const result = await saveBeat({
        id: currentBeatId ?? undefined,
        name: trimmed,
        bpm,
        kitId,
        pattern,
      });
      setIsSaving(false);

      if (result.error) {
        setError(result.error);
        return;
      }

      addToast("Beat saved to cloud!", "success");
      closeModal();
      setName("");
      setError("");
    } else {
      // Local save for guests
      const success = saveBeatLocally(trimmed);
      if (success) {
        addToast("Beat saved locally!", "success");
        closeModal();
        setName("");
        setError("");
      } else {
        setError(`Guest save limit reached (${MAX_GUEST_SAVES}). Sign up for unlimited cloud saves.`);
      }
    }
  }

  return (
    <Modal
      open={isOpen}
      onClose={() => {
        closeModal();
        setError("");
      }}
      title="Save Beat"
      size="sm"
    >
      <div className="flex flex-col gap-4">
        {/* Save destination indicator */}
        <div className="flex items-center gap-2 px-3 py-2 bg-bg-elevated rounded-[var(--radius-sm)] text-xs">
          {canCloudSave ? (
            <>
              <Cloud className="size-3.5 text-cyan" />
              <span className="text-text-body">
                Saving to <span className="text-cyan font-medium">cloud</span> as {user?.profile.displayName}
              </span>
            </>
          ) : (
            <>
              <HardDrive className="size-3.5 text-text-muted" />
              <span className="text-text-muted">
                Saving to <span className="font-medium">local storage</span>
              </span>
            </>
          )}
        </div>

        <Input
          id="beat-name"
          label="Beat name"
          placeholder="My Awesome Beat"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          error={error}
          maxLength={100}
          autoFocus
          disabled={isSaving}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
          }}
        />

        {isNewBeat && !canCloudSave && (
          <p className="text-xs text-text-muted">
            Guest saves: {savesRemaining} remaining. Sign up for unlimited cloud saves.
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={closeModal} disabled={isSaving}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Saving..." : isNewBeat ? "Save" : "Update"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default SaveModal;
