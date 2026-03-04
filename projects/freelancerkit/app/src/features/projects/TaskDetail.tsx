import { useState } from "react";
import { X, Play, Square, Trash2, Clock } from "lucide-react";
import type { Task, TaskPriority } from "@/types/project";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

interface TaskDetailProps {
  task: Task;
  columns: string[];
  onUpdate: (updates: Partial<{ title: string; description: string; column_name: string; priority: TaskPriority; due_date: string; id: string }>) => void;
  onDelete: () => void;
  onStartTimer: () => void;
  onStopTimer: (entryId: string) => void;
  onClose: () => void;
}

function TaskDetail({
  task,
  columns,
  onUpdate,
  onDelete,
  onStartTimer,
  onStopTimer,
  onClose,
}: TaskDetailProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");

  const activeTimer = (task.time_entries ?? []).find((e) => !e.end_time);
  const totalMinutes = (task.time_entries ?? []).reduce(
    (sum, e) => sum + (e.duration_minutes ?? 0),
    0,
  );

  function handleSave() {
    onUpdate({
      id: task.id,
      title,
      description: description || undefined,
    });
  }

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-md border-l border-gray-200 bg-white shadow-xl">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Task Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <Input
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSave}
          />
          <Textarea
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={handleSave}
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Column"
              options={columns.map((c) => ({ value: c, label: c }))}
              value={task.column_name}
              onChange={(e) =>
                onUpdate({ id: task.id, column_name: e.target.value })
              }
            />
            <Select
              label="Priority"
              options={[
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
              ]}
              value={task.priority}
              onChange={(e) =>
                onUpdate({
                  id: task.id,
                  priority: e.target.value as TaskPriority,
                })
              }
            />
          </div>

          <Input
            label="Due Date"
            type="date"
            value={task.due_date ?? ""}
            onChange={(e) =>
              onUpdate({ id: task.id, due_date: e.target.value || undefined })
            }
          />

          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  Time Tracked
                </span>
              </div>
              <Badge variant="blue">
                {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
              </Badge>
            </div>

            <div className="mt-3">
              {activeTimer ? (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onStopTimer(activeTimer.id)}
                  className="w-full"
                >
                  <Square className="mr-1.5 h-3.5 w-3.5" />
                  Stop Timer
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onStartTimer}
                  className="w-full"
                >
                  <Play className="mr-1.5 h-3.5 w-3.5" />
                  Start Timer
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4">
          <Button variant="danger" size="sm" onClick={onDelete} className="w-full">
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Delete Task
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
