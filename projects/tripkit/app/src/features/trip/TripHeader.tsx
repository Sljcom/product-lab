import { useState } from "react";
import { MapPin, Calendar, Share2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { formatDate, getTripDuration } from "@/core/utils/date";
import { ShareModal } from "./ShareModal";
import type { Trip } from "@/types/trip";

interface TripHeaderProps {
  trip: Trip;
}

export function TripHeader({ trip }: TripHeaderProps) {
  const [showShare, setShowShare] = useState(false);
  const navigate = useNavigate();
  const days = getTripDuration(trip.start_date, trip.end_date);

  return (
    <>
      <div className="space-y-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to trips
        </button>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{trip.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-gray-400" />
                {trip.destination}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-gray-400" />
                {formatDate(trip.start_date)} — {formatDate(trip.end_date)} ({days} days)
              </span>
            </div>
          </div>

          <Button variant="secondary" size="sm" onClick={() => setShowShare(true)}>
            <Share2 className="mr-1.5 h-4 w-4" />
            Invite
          </Button>
        </div>

        {trip.description && (
          <p className="text-sm text-gray-500">{trip.description}</p>
        )}
      </div>

      <ShareModal
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        tripName={trip.name}
        inviteToken={trip.invite_token}
      />
    </>
  );
}
