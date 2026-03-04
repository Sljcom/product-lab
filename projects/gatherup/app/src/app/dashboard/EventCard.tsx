import Link from "next/link";
import clsx from "clsx";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EVENT_THEMES, type EventTheme } from "@/lib/constants";
import { formatShortDate, pluralize } from "@/lib/utils";
import type { Event } from "@/types/database";

interface EventCardProps {
  event: Event;
  goingCount: number;
  isPast?: boolean;
}

export function EventCard({ event, goingCount, isPast }: EventCardProps) {
  const theme = EVENT_THEMES[event.theme as EventTheme] ?? EVENT_THEMES.casual;

  return (
    <Link href={`/dashboard/events/${event.id}`}>
      <Card
        className={clsx(
          "transition-shadow hover:shadow-md",
          isPast && "opacity-60"
        )}
        padding="sm"
      >
        <div
          className={`-mx-4 -mt-4 mb-3 rounded-t-xl bg-gradient-to-r px-4 py-3 ${theme.bg}`}
        >
          <span className="text-2xl">{theme.emoji}</span>
        </div>
        <h3 className="font-semibold text-gray-900 line-clamp-1">
          {event.title}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {formatShortDate(event.date_time)}
        </p>
        {event.location && (
          <p className="mt-0.5 text-sm text-gray-400 line-clamp-1">
            {event.location}
          </p>
        )}
        <div className="mt-3 flex items-center gap-2">
          <Badge variant="success">
            {goingCount} {pluralize(goingCount, "guest")}
          </Badge>
          {event.is_recurring && <Badge>Recurring</Badge>}
        </div>
      </Card>
    </Link>
  );
}
