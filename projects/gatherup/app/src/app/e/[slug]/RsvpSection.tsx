"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RsvpForm } from "./RsvpForm";
import { useRealtime } from "@/hooks/useRealtime";
import type { Rsvp } from "@/types/database";
import { pluralize } from "@/lib/utils";

interface RsvpSectionProps {
  eventId: string;
  dietaryEnabled: boolean;
  rsvps: Rsvp[];
}

export function RsvpSection({
  eventId,
  dietaryEnabled,
  rsvps: initialRsvps,
}: RsvpSectionProps) {
  const [rsvps, setRsvps] = useState(initialRsvps);
  const [showForm, setShowForm] = useState(false);

  const goingCount = rsvps.filter((r) => r.status === "going").length;
  const maybeCount = rsvps.filter((r) => r.status === "maybe").length;

  const handleRealtimeChange = useCallback(() => {
    // Force a page refresh to get updated data
    window.location.reload();
  }, []);

  useRealtime({
    table: "rsvps",
    filter: `event_id=eq.${eventId}`,
    onInsert: handleRealtimeChange,
    onUpdate: handleRealtimeChange,
  });

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <Badge variant="success">
            {goingCount} {pluralize(goingCount, "going", "going")}
          </Badge>
          {maybeCount > 0 && (
            <Badge variant="warning">{maybeCount} maybe</Badge>
          )}
        </div>
      </div>

      <Button className="mt-4 w-full" size="lg" onClick={() => setShowForm(true)}>
        RSVP Now
      </Button>

      {showForm && (
        <RsvpForm
          eventId={eventId}
          dietaryEnabled={dietaryEnabled}
          onClose={() => setShowForm(false)}
          onSuccess={(newRsvp) => {
            setRsvps((prev) => {
              const existingIdx = prev.findIndex(
                (r) => r.guest_name === newRsvp.guest_name
              );
              if (existingIdx >= 0) {
                const updated = [...prev];
                updated[existingIdx] = { ...prev[existingIdx]!, ...newRsvp };
                return updated;
              }
              return [...prev, newRsvp as Rsvp];
            });
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
