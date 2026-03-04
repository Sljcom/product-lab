import { useParams } from "react-router-dom";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Tabs } from "@/components/ui/Tabs";
import { useTripStore } from "@/stores/tripStore";
import { useTrip } from "./useTrip";
import { TripHeader } from "./TripHeader";
import { ItineraryTab } from "@/features/itinerary/ItineraryTab";
import { VoteTab } from "@/features/voting/VoteTab";
import { TasksTab } from "@/features/tasks/TasksTab";
import { ExpensesTab } from "@/features/expenses/ExpensesTab";

const TABS = [
  { id: "itinerary", label: "Itinerary" },
  { id: "votes", label: "Votes" },
  { id: "tasks", label: "Tasks" },
  { id: "expenses", label: "Expenses" },
];

export function TripDetailPage() {
  const { tripId } = useParams<{ tripId: string }>();
  const { data: trip, isLoading } = useTrip(tripId);
  const activeTab = useTripStore((s) => s.activeTab);
  const setActiveTab = useTripStore((s) => s.setActiveTab);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-lg font-medium text-gray-900">Trip not found</h2>
        <p className="mt-1 text-sm text-gray-500">This trip may have been deleted or you don't have access.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TripHeader trip={trip} />
      <Tabs
        tabs={TABS}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
      />
      <div>
        {activeTab === "itinerary" && <ItineraryTab trip={trip} />}
        {activeTab === "votes" && <VoteTab tripId={trip.id} />}
        {activeTab === "tasks" && <TasksTab tripId={trip.id} />}
        {activeTab === "expenses" && <ExpensesTab tripId={trip.id} />}
      </div>
    </div>
  );
}
