"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { logActivity } from "@/features/activity/activity-actions";
import { useToast } from "@/components/ui/toast";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";

interface LogActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  challengeId: string;
  challengeTitle: string;
  unit: string;
}

export function LogActivityModal({
  isOpen,
  onClose,
  challengeId,
  challengeTitle,
  unit,
}: LogActivityModalProps) {
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value) return;

    setIsSubmitting(true);
    const result = await logActivity({
      challenge_id: challengeId,
      value: Number(value),
      note: note || undefined,
    });
    setIsSubmitting(false);

    if (result.error) {
      showToast(result.error, "error");
      return;
    }

    showToast("+50 XP — Daily Check-in!");
    await queryClient.invalidateQueries({ queryKey: ["activities", challengeId] });
    await queryClient.invalidateQueries({ queryKey: ["challenge", challengeId] });
    await queryClient.invalidateQueries({ queryKey: ["my-challenges"] });
    setValue("");
    setNote("");
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Log Activity — ${challengeTitle}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={`${unit.charAt(0).toUpperCase() + unit.slice(1)} today`}
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={`Enter ${unit}`}
          min={0}
          required
          autoFocus
        />
        <Input
          label="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g., Morning jog"
          maxLength={280}
        />
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="flex-1">
            Submit
          </Button>
        </div>
      </form>
    </Modal>
  );
}
