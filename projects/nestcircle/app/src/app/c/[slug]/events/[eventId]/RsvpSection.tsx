"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitRsvp } from "@/app/actions/event";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";
import type { RsvpStatus } from "@/types/database";

interface RsvpData {
  id: string;
  status: string;
  guest_name: string | null;
  user_id: string | null;
  profiles: { display_name: string; avatar_url: string | null } | null;
}

interface RsvpSectionProps {
  eventId: string;
  circleSlug: string;
  currentStatus: string | null;
  isAuthenticated: boolean;
  isMember: boolean;
  rsvps: RsvpData[];
}

function RsvpSection({ eventId, circleSlug, currentStatus, isAuthenticated, isMember, rsvps }: RsvpSectionProps) {
  const [loading, setLoading] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [showGuestForm, setShowGuestForm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<RsvpStatus>("going");
  const router = useRouter();

  async function handleRsvp(status: RsvpStatus) {
    setLoading(true);
    const formData = new FormData();
    formData.set("event_id", eventId);
    formData.set("status", status);

    await submitRsvp(circleSlug, formData);
    setLoading(false);
    router.refresh();
  }

  async function handleGuestRsvp(e: React.FormEvent) {
    e.preventDefault();
    if (!guestName.trim()) return;

    setLoading(true);
    const formData = new FormData();
    formData.set("event_id", eventId);
    formData.set("status", selectedStatus);
    formData.set("guest_name", guestName);

    await submitRsvp(circleSlug, formData);
    setLoading(false);
    setGuestName("");
    setShowGuestForm(false);
    router.refresh();
  }

  const statuses: { value: RsvpStatus; label: string; color: string; activeColor: string }[] = [
    { value: "going", label: "Going", color: "border-gray-300 text-gray-700", activeColor: "border-green-600 bg-green-50 text-green-700" },
    { value: "maybe", label: "Maybe", color: "border-gray-300 text-gray-700", activeColor: "border-amber-600 bg-amber-50 text-amber-700" },
    { value: "not_going", label: "Not Going", color: "border-gray-300 text-gray-700", activeColor: "border-gray-600 bg-gray-50 text-gray-700" },
  ];

  const goingRsvps = rsvps.filter((r) => r.status === "going");
  const maybeRsvps = rsvps.filter((r) => r.status === "maybe");

  return (
    <div className="space-y-6">
      {/* RSVP buttons */}
      {isAuthenticated ? (
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700">Your RSVP</h3>
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s.value}
                onClick={() => handleRsvp(s.value)}
                disabled={loading}
                className={cn(
                  "rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors",
                  currentStatus === s.value ? s.activeColor : s.color,
                  "hover:bg-gray-50"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700">RSVP as Guest</h3>
          {showGuestForm ? (
            <form onSubmit={handleGuestRsvp} className="space-y-3">
              <Input
                placeholder="Your name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
              <div className="flex gap-2">
                {statuses.slice(0, 2).map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setSelectedStatus(s.value)}
                    className={cn(
                      "rounded-lg border-2 px-3 py-1.5 text-sm font-medium transition-colors",
                      selectedStatus === s.value ? s.activeColor : s.color
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button size="sm" type="submit" loading={loading}>Submit RSVP</Button>
                <Button size="sm" variant="ghost" type="button" onClick={() => setShowGuestForm(false)}>Cancel</Button>
              </div>
            </form>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setShowGuestForm(true)}>
              RSVP without an account
            </Button>
          )}
        </div>
      )}

      {/* Attendees */}
      {goingRsvps.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-700">Going ({goingRsvps.length})</h3>
          <div className="flex flex-wrap gap-2">
            {goingRsvps.map((r) => {
              const name = r.profiles?.display_name ?? r.guest_name ?? "Guest";
              return (
                <div key={r.id} className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1">
                  <Avatar src={r.profiles?.avatar_url} name={name} size="sm" />
                  <span className="text-xs font-medium text-green-700">{name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {maybeRsvps.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-700">Maybe ({maybeRsvps.length})</h3>
          <div className="flex flex-wrap gap-2">
            {maybeRsvps.map((r) => {
              const name = r.profiles?.display_name ?? r.guest_name ?? "Guest";
              return (
                <div key={r.id} className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1">
                  <Avatar src={r.profiles?.avatar_url} name={name} size="sm" />
                  <span className="text-xs font-medium text-amber-700">{name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default RsvpSection;
