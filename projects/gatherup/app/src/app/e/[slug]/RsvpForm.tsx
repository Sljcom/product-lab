"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { DIETARY_OPTIONS } from "@/lib/constants";
import { createRsvp } from "@/actions/rsvps";
import { setGuestName, getGuestName } from "@/types/rsvps";
import type { RsvpStatus } from "@/lib/constants";

interface RsvpFormProps {
  eventId: string;
  dietaryEnabled: boolean;
  onClose: () => void;
  onSuccess: (rsvp: {
    guest_name: string;
    status: RsvpStatus;
    dietary_prefs: string[];
  }) => void;
}

export function RsvpForm({
  eventId,
  dietaryEnabled,
  onClose,
  onSuccess,
}: RsvpFormProps) {
  const savedName = getGuestName(eventId);
  const [name, setName] = useState(savedName ?? "");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<RsvpStatus>("going");
  const [plusOne, setPlusOne] = useState(false);
  const [plusOneName, setPlusOneName] = useState("");
  const [dietaryPrefs, setDietaryPrefs] = useState<string[]>([]);
  const [dietaryOther, setDietaryOther] = useState("");
  const [loading, setLoading] = useState(false);

  function toggleDietary(id: string) {
    setDietaryPrefs((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const result = await createRsvp({
      event_id: eventId,
      guest_name: name,
      guest_email: email || undefined,
      status,
      plus_one: plusOne,
      plus_one_name: plusOneName || undefined,
      dietary_prefs: dietaryPrefs,
      dietary_other: dietaryOther || undefined,
    });

    setLoading(false);

    if (result.error) {
      toast.error("Failed to submit RSVP. Please try again.");
      return;
    }

    setGuestName(eventId, name);
    toast.success(
      status === "going"
        ? "You're in! See you there!"
        : status === "maybe"
          ? "Got it! We hope you can make it."
          : "Thanks for letting us know!"
    );
    onSuccess({ guest_name: name, status, dietary_prefs: dietaryPrefs });
  }

  return (
    <Modal open onClose={onClose} title="RSVP">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Status buttons */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Will you be there?
          </label>
          <div className="flex gap-2">
            {(
              [
                { value: "going", label: "Going", emoji: "\u{1F389}" },
                { value: "maybe", label: "Maybe", emoji: "\u{1F914}" },
                { value: "not_going", label: "Can't Make It", emoji: "\u{1F614}" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${
                  status === opt.value
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {opt.emoji} {opt.label}
              </button>
            ))}
          </div>
        </div>

        <Input
          label="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter your name"
        />

        <Input
          label="Email (optional)"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="For event updates"
        />

        {/* Plus One */}
        <div>
          <Checkbox
            label="Bringing a plus-one?"
            checked={plusOne}
            onChange={(e) => setPlusOne(e.target.checked)}
          />
          {plusOne && (
            <div className="mt-2 ml-6">
              <Input
                value={plusOneName}
                onChange={(e) => setPlusOneName(e.target.value)}
                placeholder="Plus-one's name"
              />
            </div>
          )}
        </div>

        {/* Dietary Preferences */}
        {dietaryEnabled && status !== "not_going" && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Dietary Preferences
            </label>
            <div className="grid grid-cols-2 gap-2">
              {DIETARY_OPTIONS.map((opt) => (
                <Checkbox
                  key={opt.id}
                  label={opt.label}
                  checked={dietaryPrefs.includes(opt.id)}
                  onChange={() => toggleDietary(opt.id)}
                />
              ))}
            </div>
            <div className="mt-2">
              <Textarea
                value={dietaryOther}
                onChange={(e) => setDietaryOther(e.target.value)}
                placeholder="Other dietary needs or allergies..."
                rows={2}
              />
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1" loading={loading}>
            Submit RSVP
          </Button>
        </div>
      </form>
    </Modal>
  );
}
