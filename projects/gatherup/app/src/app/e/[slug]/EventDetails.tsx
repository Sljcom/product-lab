import { Card } from "@/components/ui/Card";
import { formatEventDate } from "@/lib/utils";

interface EventDetailsProps {
  dateTime: string;
  location: string | null;
  description: string | null;
}

export function EventDetails({
  dateTime,
  location,
  description,
}: EventDetailsProps) {
  return (
    <Card>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <svg
            className="mt-0.5 h-5 w-5 shrink-0 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <div>
            <p className="font-medium text-gray-900">
              {formatEventDate(dateTime)}
            </p>
          </div>
        </div>

        {location && (
          <div className="flex items-start gap-3">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <p className="text-gray-700">{location}</p>
          </div>
        )}

        {description && (
          <div className="border-t pt-4">
            <p className="whitespace-pre-wrap text-sm text-gray-600">
              {description}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
