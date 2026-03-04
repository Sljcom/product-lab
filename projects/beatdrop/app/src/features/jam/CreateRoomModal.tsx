import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useUiStore } from "@/stores/ui-store";
import { createRoom } from "@/lib/rooms-api";
import { KITS } from "@/lib/audio/kits";
import { DEFAULT_BPM, DEFAULT_KIT_ID, MIN_BPM, MAX_BPM } from "@/lib/constants";

function CreateRoomModal() {
  const { activeModal, closeModal, addToast } = useUiStore();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [kitId, setKitId] = useState(DEFAULT_KIT_ID);
  const [bpm, setBpm] = useState(DEFAULT_BPM);
  const [isPrivate, setIsPrivate] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");

  const isOpen = activeModal === "create-room";
  const kits = KITS;

  async function handleCreate() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Give your room a name");
      return;
    }

    setIsCreating(true);
    setError("");

    const result = await createRoom({
      name: trimmed,
      kitId,
      bpm,
      isPrivate,
    });

    if (result.error) {
      setError(result.error);
      setIsCreating(false);
      return;
    }

    if (result.room) {
      addToast(`Room "${trimmed}" created!`, "success");
      closeModal();
      resetForm();
      navigate(`/jam/${result.room.id}`);
    }

    setIsCreating(false);
  }

  function resetForm() {
    setName("");
    setKitId(DEFAULT_KIT_ID);
    setBpm(DEFAULT_BPM);
    setIsPrivate(false);
    setError("");
  }

  return (
    <Modal
      open={isOpen}
      onClose={() => {
        closeModal();
        resetForm();
      }}
      title="Create Jam Room"
      size="sm"
    >
      <div className="flex flex-col gap-4">
        {error && (
          <p className="text-sm text-error bg-error/10 rounded-[var(--radius-sm)] px-3 py-2">
            {error}
          </p>
        )}

        <Input
          id="room-name"
          label="Room name"
          placeholder="Friday Night Beats"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          maxLength={50}
          autoFocus
          disabled={isCreating}
        />

        {/* Kit selector */}
        <div>
          <label className="block text-xs font-medium text-text-body mb-1.5">
            Sound Kit
          </label>
          <select
            value={kitId}
            onChange={(e) => setKitId(e.target.value)}
            disabled={isCreating}
            className="w-full rounded-[var(--radius-md)] bg-bg-elevated border border-border px-3 py-2 text-sm text-text-bright focus:outline-none focus:ring-2 focus:ring-violet/30 focus:border-violet"
          >
            {kits.map((kit) => (
              <option key={kit.id} value={kit.id}>
                {kit.name}
              </option>
            ))}
          </select>
        </div>

        {/* BPM */}
        <div>
          <label className="block text-xs font-medium text-text-body mb-1.5">
            BPM: {bpm}
          </label>
          <input
            type="range"
            min={MIN_BPM}
            max={MAX_BPM}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            disabled={isCreating}
            className="w-full accent-violet"
          />
          <div className="flex justify-between text-xs text-text-muted mt-1">
            <span>{MIN_BPM}</span>
            <span>{MAX_BPM}</span>
          </div>
        </div>

        {/* Private toggle */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.target.checked)}
            disabled={isCreating}
            className="rounded accent-violet"
          />
          <span className="text-sm text-text-body">Private room (invite only)</span>
        </label>

        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={closeModal} disabled={isCreating}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleCreate} disabled={isCreating}>
            {isCreating ? "Creating..." : "Create Room"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default CreateRoomModal;
