import { Plus, Map } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { TripCard } from "./TripCard";
import { useTripsList } from "./useTripsList";

export function DashboardPage() {
  const { data: trips, isLoading } = useTripsList();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <PageContainer
      title="My Trips"
      subtitle="Plan, organize, and track your adventures"
      action={
        <Button onClick={() => navigate("/trips/new")}>
          <Plus className="mr-1.5 h-4 w-4" />
          New Trip
        </Button>
      }
    >
      {!trips || trips.length === 0 ? (
        <EmptyState
          icon={<Map className="h-12 w-12" />}
          title="No trips yet"
          description="Create your first trip and invite friends to plan together."
          actionLabel="Create Trip"
          onAction={() => navigate("/trips/new")}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
