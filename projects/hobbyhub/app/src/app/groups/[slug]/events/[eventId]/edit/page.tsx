"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import {
  RECURRENCE_OPTIONS,
  MAX_EVENT_TITLE_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_LOCATION_LENGTH,
} from "@/lib/constants";
import type { Database, RecurrenceType } from "@/types/database";

type Event = Database["public"]["Tables"]["events"]["Row"];

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams<{ slug: string; eventId: string }>();
  const { slug, eventId } = params;

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [locationName, setLocationName] = useState("");
  const [locationUrl, setLocationUrl] = useState("");
  const [capacity, setCapacity] = useState("");
  const [recurrence, setRecurrence] = useState<RecurrenceType>("none");
  const [recurrenceEndDate, setRecurrenceEndDate] = useState("");

  useEffect(() => {
    async function loadEvent() {
      const res = await fetch(`/api/groups/${slug}/events/${eventId}`);
      if (res.ok) {
        const data: Event = await res.json();
        setEvent(data);
        setTitle(data.title);
        setDescription(data.description ?? "");
        const start = new Date(data.starts_at);
        setDate(start.toISOString().slice(0, 10));
        setStartTime(start.toTimeString().slice(0, 5));
        if (data.ends_at) {
          const end = new Date(data.ends_at);
          setEndDate(end.toISOString().slice(0, 10));
          setEndTime(end.toTimeString().slice(0, 5));
        }
        setLocationName(data.location_name ?? "");
        setLocationUrl(data.location_url ?? "");
        setCapacity(data.capacity?.toString() ?? "");
        setRecurrence(data.recurrence);
        setRecurrenceEndDate(data.recurrence_end_date ?? "");
      } else {
        setError("Failed to load event");
      }
      setLoading(false);
    }
    loadEvent();
  }, [slug, eventId]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const startsAt = new Date(`${date}T${startTime}`).toISOString();
    const endsAt = endDate && endTime
      ? new Date(`${endDate}T${endTime}`).toISOString()
      : undefined;

    try {
      const res = await fetch(`/api/groups/${slug}/events/${eventId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || undefined,
          starts_at: startsAt,
          ends_at: endsAt,
          location_name: locationName || undefined,
          location_url: locationUrl || undefined,
          capacity: capacity ? parseInt(capacity, 10) : null,
          recurrence,
          recurrence_end_date: recurrenceEndDate || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to update event");
      }

      router.push(`/groups/${slug}/events/${eventId}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/groups/${slug}/events/${eventId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete event");
      router.push(`/groups/${slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <p className="text-gray-600">Event not found or you don&apos;t have permission to edit it.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Edit Event</h1>

      <Card className="mt-6">
        <form onSubmit={handleSave} className="space-y-5">
          <Input
            label="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={MAX_EVENT_TITLE_LENGTH}
          />

          <Textarea
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={MAX_DESCRIPTION_LENGTH}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start Date"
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

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="End Date (optional)"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
            <Input
              label="End Time (optional)"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          <Input
            label="Location Name"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            maxLength={MAX_LOCATION_LENGTH}
          />

          <Input
            label="Location URL"
            type="url"
            value={locationUrl}
            onChange={(e) => setLocationUrl(e.target.value)}
          />

          <Input
            label="Capacity"
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Leave empty for unlimited"
            min={1}
          />

          <Select
            label="Recurrence"
            value={recurrence}
            onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
            options={RECURRENCE_OPTIONS}
          />

          {recurrence !== "none" && (
            <Input
              label="Recurrence End Date"
              type="date"
              value={recurrenceEndDate}
              onChange={(e) => setRecurrenceEndDate(e.target.value)}
            />
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={saving || !title}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </Card>

      <Card className="mt-6 border-red-200">
        <h2 className="text-lg font-semibold text-red-700">Danger Zone</h2>
        <p className="mt-1 text-sm text-gray-600">
          Deleting this event will remove all RSVPs permanently.
        </p>
        {showDeleteConfirm ? (
          <div className="mt-4 flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Yes, Delete Event"}
            </Button>
          </div>
        ) : (
          <Button
            variant="danger"
            size="sm"
            className="mt-4"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete Event
          </Button>
        )}
      </Card>
    </div>
  );
}
