import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate, formatTime, formatRelativeDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Event = Database["public"]["Tables"]["events"]["Row"];

interface EventListProps {
  events: Event[];
  slug: string;
}

export function EventList({ events, slug }: EventListProps) {
  return (
    <div className="mt-3 space-y-3">
      {events.map((event) => (
        <Link key={event.id} href={`/groups/${slug}/events/${event.id}`}>
          <Card padding="sm" className="transition-colors hover:border-blue-200 hover:bg-blue-50/50">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-gray-900">{event.title}</h3>
                <p className="mt-0.5 text-sm text-gray-600">
                  {formatDate(event.starts_at)} at {formatTime(event.starts_at)}
                </p>
                {event.location_name && (
                  <p className="mt-0.5 text-sm text-gray-500">
                    {event.location_name}
                  </p>
                )}
              </div>
              <div className="shrink-0">
                <Badge variant="info">
                  {formatRelativeDate(event.starts_at)}
                </Badge>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
