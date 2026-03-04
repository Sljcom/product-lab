"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { sendEventUpdate } from "@/actions/updates";
import { formatEventDate } from "@/lib/utils";
import type { EventUpdate } from "@/types/database";

interface EventUpdaterProps {
  eventId: string;
  updates: EventUpdate[];
}

export function EventUpdater({ eventId, updates: initialUpdates }: EventUpdaterProps) {
  const [updates, setUpdates] = useState(initialUpdates);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!message.trim()) return;
    setLoading(true);

    const result = await sendEventUpdate({
      event_id: eventId,
      message: message.trim(),
    });

    setLoading(false);

    if (result.error) {
      toast.error("Failed to send update");
      return;
    }

    setUpdates((prev) => [
      {
        id: crypto.randomUUID(),
        event_id: eventId,
        message: message.trim(),
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
    setMessage("");
    toast.success("Update sent!");
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">Event Updates</h2>
      <p className="mt-1 text-sm text-gray-500">
        Post updates visible to all guests on the event page.
      </p>

      <div className="mt-4 space-y-3">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g., Location changed to the rooftop! or Bringing extra chairs."
          rows={2}
        />
        <Button
          onClick={handleSend}
          loading={loading}
          disabled={!message.trim()}
        >
          Post Update
        </Button>
      </div>

      {updates.length > 0 && (
        <div className="mt-6 space-y-3">
          {updates.map((update) => (
            <div
              key={update.id}
              className="rounded-lg border border-gray-100 bg-gray-50 p-3"
            >
              <p className="text-sm text-gray-700">{update.message}</p>
              <p className="mt-1 text-xs text-gray-400">
                {formatEventDate(update.created_at)}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
