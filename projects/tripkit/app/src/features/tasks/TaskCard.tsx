import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Task, TaskStatus } from "@/types/task";

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

const statusIcons: Record<TaskStatus, React.ReactNode> = {
  open: <Circle className="h-5 w-5 text-gray-400" />,
  in_progress: <Clock className="h-5 w-5 text-blue-500" />,
  done: <CheckCircle2 className="h-5 w-5 text-green-500" />,
};

const nextStatus: Record<TaskStatus, TaskStatus> = {
  open: "in_progress",
  in_progress: "done",
  done: "open",
};

export function TaskCard({ task, onStatusChange }: TaskCardProps) {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onStatusChange(task.id, nextStatus[task.status])}
          className="mt-0.5 shrink-0"
        >
          {statusIcons[task.status]}
        </button>
        <div className="min-w-0 flex-1">
          <h4 className={`font-medium ${task.status === "done" ? "text-gray-400 line-through" : "text-gray-900"}`}>
            {task.title}
          </h4>
          {task.description && (
            <p className="mt-0.5 text-sm text-gray-500">{task.description}</p>
          )}
        </div>
        <Badge
          variant={
            task.status === "done"
              ? "success"
              : task.status === "in_progress"
                ? "info"
                : "default"
          }
        >
          {task.status === "in_progress" ? "In Progress" : task.status === "done" ? "Done" : "Open"}
        </Badge>
      </div>
    </Card>
  );
}
