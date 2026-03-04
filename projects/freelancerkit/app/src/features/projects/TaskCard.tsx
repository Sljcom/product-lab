import { Calendar, Clock, GripVertical } from "lucide-react";
import type { Task } from "@/types/project";
import Badge from "@/components/ui/Badge";
import { PRIORITY_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

const PRIORITY_VARIANTS: Record<string, "gray" | "yellow" | "red"> = {
  low: "gray",
  medium: "yellow",
  high: "red",
};

function TaskCard({ task, onClick }: TaskCardProps) {
  const totalMinutes = (task.time_entries ?? []).reduce(
    (sum, e) => sum + (e.duration_minutes ?? 0),
    0,
  );

  return (
    <button
      onClick={onClick}
      className="w-full rounded-lg border border-gray-200 bg-white p-3 text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="mb-1 flex items-start gap-2">
        <GripVertical className="mt-0.5 h-4 w-4 shrink-0 cursor-grab text-gray-300" />
        <p className="text-sm font-medium text-gray-900">{task.title}</p>
      </div>
      <div className="ml-6 flex flex-wrap items-center gap-2">
        <Badge variant={PRIORITY_VARIANTS[task.priority] ?? "gray"}>
          {PRIORITY_LABELS[task.priority]}
        </Badge>
        {task.due_date && (
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="h-3 w-3" />
            {formatDate(task.due_date)}
          </span>
        )}
        {totalMinutes > 0 && (
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="h-3 w-3" />
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </span>
        )}
      </div>
    </button>
  );
}

export default TaskCard;
