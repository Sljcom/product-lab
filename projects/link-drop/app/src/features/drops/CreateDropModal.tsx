import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { useCreateDrop } from "@/hooks/useDrops";
import { useAuth } from "@/hooks/useAuth";
import { useUiStore } from "@/store/uiStore";
import { Globe, Lock } from "lucide-react";
import clsx from "clsx";

export function CreateDropModal() {
  const { createDropModalOpen, closeCreateDropModal } = useUiStore();
  const { user } = useAuth();
  const createDrop = useCreateDrop();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !user) return;

    const drop = await createDrop.mutateAsync({
      title: title.trim(),
      description: description.trim(),
      is_public: isPublic,
      user_id: user.id,
    });

    setTitle("");
    setDescription("");
    setIsPublic(false);
    closeCreateDropModal();
    navigate(`/drops/${drop.id}`);
  }

  return (
    <Modal
      open={createDropModalOpen}
      onClose={closeCreateDropModal}
      title="Create a Drop"
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <Input
          label="Name"
          placeholder="e.g., Design Inspiration"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">
            Description
          </label>
          <textarea
            placeholder="What's this collection about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 resize-none"
          />
        </div>

        {/* Visibility toggle */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">
            Visibility
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsPublic(false)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                !isPublic
                  ? "border-primary-400 bg-primary-50 text-primary-600"
                  : "border-border text-text-secondary hover:bg-surface-alt"
              )}
            >
              <Lock className="size-4" />
              Private
            </button>
            <button
              type="button"
              onClick={() => setIsPublic(true)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                isPublic
                  ? "border-primary-400 bg-primary-50 text-primary-600"
                  : "border-border text-text-secondary hover:bg-surface-alt"
              )}
            >
              <Globe className="size-4" />
              Public
            </button>
          </div>
        </div>

        <Button
          type="submit"
          loading={createDrop.isPending}
          className="w-full"
        >
          Create Drop
        </Button>
      </form>
    </Modal>
  );
}
