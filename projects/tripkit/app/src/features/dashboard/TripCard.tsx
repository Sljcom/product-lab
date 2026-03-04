import { useNavigate } from "react-router-dom";
import { Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/core/utils/date";
import type { Trip } from "@/types/trip";

interface TripCardProps {
  trip: Trip;
}

export function TripCard({ trip }: TripCardProps) {
  const navigate = useNavigate();
  const isUpcoming = new Date(trip.start_date) > new Date();
  const isPast = new Date(trip.end_date) < new Date();

  return (
    <Card hoverable onClick={() => navigate(`/trips/${trip.id}`)}>
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-gray-900">{trip.name}</h3>
          <Badge variant={isPast ? "default" : isUpcoming ? "info" : "success"}>
            {isPast ? "Past" : isUpcoming ? "Upcoming" : "Active"}
          </Badge>
        </div>

        <div className="flex flex-col gap-1.5 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{trip.destination}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>
              {formatDate(trip.start_date)} — {formatDate(trip.end_date)}
            </span>
          </div>
        </div>

        {trip.description && (
          <p className="line-clamp-2 text-sm text-gray-500">{trip.description}</p>
        )}
      </div>
    </Card>
  );
}
