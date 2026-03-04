import { Card } from "@/components/ui/Card";
import { DIETARY_OPTIONS } from "@/lib/constants";
import type { Rsvp } from "@/types/database";

interface DietarySummaryProps {
  rsvps: Rsvp[];
}

export function DietarySummary({ rsvps }: DietarySummaryProps) {
  const goingRsvps = rsvps.filter((r) => r.status === "going");
  const noRestrictions = goingRsvps.filter(
    (r) => r.dietary_prefs.length === 0 && !r.dietary_other
  ).length;

  // Aggregate dietary preferences
  const counts = new Map<string, number>();
  for (const rsvp of goingRsvps) {
    for (const pref of rsvp.dietary_prefs) {
      counts.set(pref, (counts.get(pref) ?? 0) + 1);
    }
  }

  const otherNotes = goingRsvps
    .filter((r) => r.dietary_other)
    .map((r) => ({ name: r.guest_name, note: r.dietary_other! }));

  if (counts.size === 0 && otherNotes.length === 0) {
    return null;
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">Dietary Summary</h2>
      <p className="mt-1 text-sm text-gray-500">
        Based on {goingRsvps.length} confirmed guest{goingRsvps.length !== 1 ? "s" : ""}
      </p>

      <div className="mt-4 space-y-2">
        {DIETARY_OPTIONS.map((opt) => {
          const count = counts.get(opt.id);
          if (!count) return null;
          return (
            <div key={opt.id} className="flex items-center justify-between text-sm">
              <span className="text-gray-700">{opt.label}</span>
              <span className="font-medium text-gray-900">{count}</span>
            </div>
          );
        })}
        {noRestrictions > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700">No restrictions</span>
            <span className="font-medium text-gray-900">{noRestrictions}</span>
          </div>
        )}
      </div>

      {otherNotes.length > 0 && (
        <div className="mt-4 border-t pt-4">
          <h3 className="text-sm font-medium text-gray-700">Other Notes</h3>
          <ul className="mt-2 space-y-1">
            {otherNotes.map((note) => (
              <li key={note.name} className="text-sm text-gray-600">
                <span className="font-medium">{note.name}:</span> {note.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
