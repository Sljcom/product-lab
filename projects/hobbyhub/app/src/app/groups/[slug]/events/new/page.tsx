"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import {
  RECURRENCE_OPTIONS,
  MAX_EVENT_TITLE_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_LOCATION_LENGTH,
} from "@/lib/constants";
import type { RecurrenceType } from "@/types/database";

export default function CreateEventPage() {
  const router = useRouter();
  const routeParams = useParams<{ slug: string }>();
  const slug = routeParams.slug;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [locationName, setLocationName] = useState("");
  const [locationUrl, setLocationUrl] = useState("");
  const [description, setDescription] = useState("");
  const [recurrence, setRecurrence] = useState<RecurrenceType>("none");
  const [recurrenceEndDate, setRecurrenceEndDate] = useState("");
  const [capacity, setCapacity] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Event title is required.");
      return;
    }

    if (!date || !startTime) {
      setError("Start date and time are required.");
      return;
    }

    setLoading(true);

    const startsAt = new Date(`${date}T${startTime}`).toISOString();
    const endsAt = endTime ? new Date(`${date}T${endTime}`).toISOString() : undefined;

    try {
      const res = await fetch(`/api/groups/${slug}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined,
          starts_at: startsAt,
          ends_at: endsAt,
          location_name: locationName.trim() || undefined,
          location_url: locationUrl.trim() || undefined,
          capacity: capacity ? parseInt(capacity, 10) : undefined,
          recurrence,
          recurrence_end_date: recurrenceEndDate || undefined,
        }),
      });

      if (!res.ok) {
        const data: { error?: string } = await res.json();
        throw new Error(data.error ?? "Failed to create event");
      }

      router.push(`/groups/${slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Create Event</h1>
      <p className="mt-1 text-sm text-gray-600">
        Schedule a new event for your group.
      </p>

      <Card className="mt-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Weekly Pickup Game"
            required
            maxLength={MAX_EVENT_TITLE_LENGTH}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Input
              label="Start Time"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </div>

          <Input
            label="End Time (optional)"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />

          <Input
            label="Location Name"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            placeholder="e.g. Zilker Park Courts"
            maxLength={MAX_LOCATION_LENGTH}
          />

          <Input
            label="Location URL (optional)"
            type="url"
            value={locationUrl}
            onChange={(e) => setLocationUrl(e.target.value)}
            placeholder="https://maps.google.com/..."
          />

          <Textarea
            label="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What should attendees know about this event?"
            maxLength={MAX_DESCRIPTION_LENGTH}
          />

          <Select
            label="Recurrence"
            value={recurrence}
            onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
            options={RECURRENCE_OPTIONS}
          />

          {recurrence !== "none" && (
            <Input
              label="Recurrence End Date (optional)"
              type="date"
              value={recurrenceEndDate}
              onChange={(e) => setRecurrenceEndDate(e.target.value)}
            />
          )}

          <Input
            label="Capacity (optional)"
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Leave empty for unlimited"
            min={1}
          />

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={loading || !title.trim()}
            >
              {loading ? "Creating..." : "Create Event"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
