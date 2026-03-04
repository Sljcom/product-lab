import { Card } from "@/components/ui/Card";
import { getInitials } from "@/lib/utils";
import type { Rsvp } from "@/types/database";

interface GuestListProps {
  rsvps: Rsvp[];
}

export function GuestList({ rsvps }: GuestListProps) {
  const goingRsvps = rsvps.filter((r) => r.status === "going");
  const maybeRsvps = rsvps.filter((r) => r.status === "maybe");

  if (goingRsvps.length === 0 && maybeRsvps.length === 0) {
    return (
      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">Guest List</h2>
        <p className="mt-2 text-sm text-gray-500">
          No RSVPs yet. Be the first!
        </p>
      </Card>
    );
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">Guest List</h2>

      {goingRsvps.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-500">Going</h3>
          <ul className="mt-2 space-y-2">
            {goingRsvps.map((rsvp) => (
              <li key={rsvp.id} className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-medium text-green-700">
                  {getInitials(rsvp.guest_name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {rsvp.guest_name}
                    {rsvp.plus_one && rsvp.plus_one_name && (
                      <span className="text-gray-500">
                        {" "}
                        + {rsvp.plus_one_name}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {maybeRsvps.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-500">Maybe</h3>
          <ul className="mt-2 space-y-2">
            {maybeRsvps.map((rsvp) => (
              <li key={rsvp.id} className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-xs font-medium text-yellow-700">
                  {getInitials(rsvp.guest_name)}
                </div>
                <p className="text-sm text-gray-600">{rsvp.guest_name}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
