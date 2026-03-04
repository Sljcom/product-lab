import { Clock, MapPin, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ACTIVITY_CATEGORIES, type Activity } from "@/types/trip";
import { formatTime } from "@/core/utils/date";

interface ActivityCardProps {
  activity: Activity;
  onDelete: (id: string) => void;
}

export function ActivityCard({ activity, onDelete }: ActivityCardProps) {
  const category = ACTIVITY_CATEGORIES.find((c) => c.value === activity.category);

  return (
    <Card className="group relative">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg">
          {category?.emoji ?? "📌"}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-900">{activity.name}</h4>
            <Badge>{category?.label ?? "Other"}</Badge>
          </div>

          {activity.location && (
            <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="h-3.5 w-3.5" />
              <span>{activity.location}</span>
            </div>
          )}

          {activity.start_time && (
            <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              <span>
                {formatTime(activity.start_time)}
                {activity.end_time && ` — ${formatTime(activity.end_time)}`}
              </span>
            </div>
          )}

          {activity.notes && (
            <p className="mt-1.5 text-sm text-gray-500">{activity.notes}</p>
          )}
        </div>

        <button
          onClick={() => onDelete(activity.id)}
          className="shrink-0 rounded-lg p-1.5 text-gray-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}
