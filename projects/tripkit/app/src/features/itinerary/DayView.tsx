import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ActivityCard } from "./ActivityCard";
import { AddActivityModal } from "./AddActivityModal";
import { useCreateActivity, useDeleteActivity } from "./useActivities";
import type { Activity, ActivityCategory } from "@/types/trip";

interface DayViewProps {
  tripId: string;
  dayIndex: number;
  dayLabel: string;
  activities: Activity[];
}

export function DayView({ tripId, dayIndex, dayLabel, activities }: DayViewProps) {
  const [showAdd, setShowAdd] = useState(false);
  const createActivity = useCreateActivity();
  const deleteActivity = useDeleteActivity();

  function handleAdd(data: { name: string; location?: string; start_time?: string; end_time?: string; category: ActivityCategory; notes?: string }) {
    createActivity.mutate({
      trip_id: tripId,
      day_index: dayIndex,
      name: data.name,
      location: data.location,
      start_time: data.start_time,
      end_time: data.end_time,
      category: data.category,
      notes: data.notes,
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">
          Day {dayIndex + 1} — {dayLabel}
        </h3>
        <Button size="sm" variant="ghost" onClick={() => setShowAdd(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Add
        </Button>
      </div>

      {activities.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center">
          <p className="text-sm text-gray-500">No activities yet</p>
          <Button size="sm" variant="ghost" className="mt-2" onClick={() => setShowAdd(true)}>
            Add the first activity
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onDelete={(id) => deleteActivity.mutate({ id, tripId })}
            />
          ))}
        </div>
      )}

      <AddActivityModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
        dayLabel={dayLabel}
      />
    </div>
  );
}
