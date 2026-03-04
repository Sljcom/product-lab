import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { DayView } from "./DayView";
import { useActivities } from "./useActivities";
import { getTripDuration, getDayLabel } from "@/core/utils/date";
import type { Trip } from "@/types/trip";

interface ItineraryTabProps {
  trip: Trip;
}

export function ItineraryTab({ trip }: ItineraryTabProps) {
  const { data: activities, isLoading } = useActivities(trip.id);
  const numDays = getTripDuration(trip.start_date, trip.end_date);

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {Array.from({ length: numDays }, (_, i) => {
        const dayActivities = (activities ?? []).filter((a) => a.day_index === i);
        return (
          <DayView
            key={i}
            tripId={trip.id}
            dayIndex={i}
            dayLabel={getDayLabel(trip.start_date, i)}
            activities={dayActivities}
          />
        );
      })}
    </div>
  );
}
