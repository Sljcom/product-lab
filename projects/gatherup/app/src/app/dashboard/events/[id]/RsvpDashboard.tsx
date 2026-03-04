import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DIETARY_OPTIONS } from "@/lib/constants";
import { getInitials, pluralize } from "@/lib/utils";
import type { Rsvp } from "@/types/database";

interface RsvpDashboardProps {
  rsvps: Rsvp[];
  dietaryEnabled: boolean;
}

export function RsvpDashboard({ rsvps, dietaryEnabled }: RsvpDashboardProps) {
  const goingCount = rsvps.filter((r) => r.status === "going").length;
  const maybeCount = rsvps.filter((r) => r.status === "maybe").length;
  const notGoingCount = rsvps.filter((r) => r.status === "not_going").length;
  const goingRsvps = rsvps.filter((r) => r.status === "going");

  // Dietary aggregation
  const dietaryCounts = new Map<string, number>();
  for (const rsvp of goingRsvps) {
    for (const pref of rsvp.dietary_prefs) {
      dietaryCounts.set(pref, (dietaryCounts.get(pref) ?? 0) + 1);
    }
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">RSVPs</h2>

      {/* Summary Badges */}
      <div className="mt-3 flex gap-3">
        <div className="rounded-lg bg-green-50 px-4 py-2 text-center">
          <p className="text-2xl font-bold text-green-700">{goingCount}</p>
          <p className="text-xs text-green-600">Going</p>
        </div>
        <div className="rounded-lg bg-yellow-50 px-4 py-2 text-center">
          <p className="text-2xl font-bold text-yellow-700">{maybeCount}</p>
          <p className="text-xs text-yellow-600">Maybe</p>
        </div>
        <div className="rounded-lg bg-gray-50 px-4 py-2 text-center">
          <p className="text-2xl font-bold text-gray-500">{notGoingCount}</p>
          <p className="text-xs text-gray-500">Declined</p>
        </div>
      </div>

      {/* Dietary Summary */}
      {dietaryEnabled && dietaryCounts.size > 0 && (
        <div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-4">
          <h3 className="text-sm font-medium text-gray-700">
            Dietary Summary ({goingCount} {pluralize(goingCount, "guest")})
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {DIETARY_OPTIONS.map((opt) => {
              const count = dietaryCounts.get(opt.id);
              if (!count) return null;
              return (
                <Badge key={opt.id}>
                  {opt.label}: {count}
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {/* Guest List */}
      {rsvps.length > 0 ? (
        <ul className="mt-4 divide-y divide-gray-100">
          {rsvps.map((rsvp) => (
            <li key={rsvp.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-700">
                  {getInitials(rsvp.guest_name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {rsvp.guest_name}
                    {rsvp.plus_one && rsvp.plus_one_name && (
                      <span className="text-gray-500"> + {rsvp.plus_one_name}</span>
                    )}
                  </p>
                  {rsvp.dietary_prefs.length > 0 && (
                    <p className="text-xs text-gray-500">
                      {rsvp.dietary_prefs
                        .map(
                          (p) =>
                            DIETARY_OPTIONS.find((o) => o.id === p)?.label ?? p
                        )
                        .join(", ")}
                    </p>
                  )}
                  {rsvp.dietary_other && (
                    <p className="text-xs text-gray-400">
                      Note: {rsvp.dietary_other}
                    </p>
                  )}
                </div>
              </div>
              <Badge
                variant={
                  rsvp.status === "going"
                    ? "success"
                    : rsvp.status === "maybe"
                      ? "warning"
                      : "default"
                }
              >
                {rsvp.status === "going"
                  ? "Going"
                  : rsvp.status === "maybe"
                    ? "Maybe"
                    : "Declined"}
              </Badge>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-gray-500">
          No RSVPs yet. Share your event link to start collecting responses.
        </p>
      )}
    </Card>
  );
}
