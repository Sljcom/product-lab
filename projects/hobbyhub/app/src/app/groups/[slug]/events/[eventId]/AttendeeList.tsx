import { Avatar } from "@/components/ui/Avatar";
import type { Database, RsvpStatus } from "@/types/database";

type RsvpWithProfile = Database["public"]["Tables"]["rsvps"]["Row"] & {
  profiles: Database["public"]["Tables"]["profiles"]["Row"] | null;
};

interface AttendeeListProps {
  attendees: RsvpWithProfile[];
  capacity: number | null;
}

interface AttendeeSection {
  status: RsvpStatus;
  title: string;
}

const SECTIONS: AttendeeSection[] = [
  { status: "going", title: "Going" },
  { status: "maybe", title: "Maybe" },
  { status: "not_going", title: "Not Going" },
];

export function AttendeeList({ attendees, capacity }: AttendeeListProps) {
  if (attendees.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No RSVPs yet. Be the first to respond!
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {SECTIONS.map(({ status, title }) => {
        const sectionAttendees = attendees.filter((a) => a.status === status);

        if (sectionAttendees.length === 0) {
          return null;
        }

        const goingNonWaitlisted =
          status === "going"
            ? sectionAttendees.filter((a) => !a.waitlisted).length
            : sectionAttendees.length;

        return (
          <section key={status}>
            <h3 className="text-sm font-semibold text-gray-900">
              {title} ({sectionAttendees.length})
              {status === "going" && capacity !== null && (
                <span className="ml-2 font-normal text-gray-500">
                  {goingNonWaitlisted}/{capacity} spots filled
                </span>
              )}
            </h3>
            <ul className="mt-2 space-y-2">
              {sectionAttendees.map((attendee) => (
                <li key={attendee.id} className="flex items-center gap-3">
                  <Avatar
                    name={attendee.profiles?.name ?? "Unknown"}
                    imageUrl={attendee.profiles?.avatar_url}
                    size="sm"
                  />
                  <span className="text-sm text-gray-900">
                    {attendee.profiles?.name ?? "Unknown member"}
                  </span>
                  {attendee.waitlisted && (
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800">
                      Waitlisted
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
