"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createEvent } from "@/app/actions/event";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.set("title", title);
    formData.set("description", description);
    formData.set("location", location);
    formData.set("starts_at", new Date(startsAt).toISOString());
    if (endsAt) formData.set("ends_at", new Date(endsAt).toISOString());

    const result = await createEvent(slug, formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.push(`/c/${slug}/events`);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/c/${slug}/events`}
        className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to events
      </Link>

      <Card>
        <h1 className="mb-6 text-xl font-bold text-gray-900">Create Event</h1>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="title"
            label="Event Title"
            placeholder="e.g. Saturday Morning Run"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
          />

          <Textarea
            id="description"
            label="Description"
            placeholder="What's this event about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />

          <Input
            id="location"
            label="Location"
            placeholder="Physical address or meeting URL (e.g. Zoom link)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="starts_at"
              type="datetime-local"
              label="Start Date & Time"
              value={startsAt}
              onChange={(e) => setStartsAt(e.target.value)}
              required
            />
            <Input
              id="ends_at"
              type="datetime-local"
              label="End Date & Time (optional)"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="secondary" type="button" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" loading={loading} disabled={!title.trim() || !startsAt}>
              Create Event
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
