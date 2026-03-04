import { useState } from "react";
import { Plus, ListTodo } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { TaskCard } from "./TaskCard";
import { useTasks, useCreateTask, useUpdateTaskStatus } from "./useTasks";

interface TasksTabProps {
  tripId: string;
}

export function TasksTab({ tripId }: TasksTabProps) {
  const { data: tasks, isLoading } = useTasks(tripId);
  const createTask = useCreateTask();
  const updateStatus = useUpdateTaskStatus();
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleAdd() {
    if (!title.trim()) return;
    createTask.mutate({ trip_id: tripId, title: title.trim(), description: description.trim() || undefined });
    setTitle("");
    setDescription("");
    setShowAdd(false);
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  const openTasks = (tasks ?? []).filter((t) => t.status !== "done");
  const doneTasks = (tasks ?? []).filter((t) => t.status === "done");

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={() => setShowAdd(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Add Task
        </Button>
      </div>

      {!tasks || tasks.length === 0 ? (
        <EmptyState
          icon={<ListTodo className="h-12 w-12" />}
          title="No tasks yet"
          description="Add tasks to organize what needs to be done."
          actionLabel="Add Task"
          onAction={() => setShowAdd(true)}
        />
      ) : (
        <>
          {openTasks.length > 0 && (
            <div className="space-y-2">
              {openTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={(id, status) => updateStatus.mutate({ id, tripId, status })}
                />
              ))}
            </div>
          )}
          {doneTasks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500">Completed ({doneTasks.length})</h3>
              {doneTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={(id, status) => updateStatus.mutate({ id, tripId, status })}
                />
              ))}
            </div>
          )}
        </>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Task">
        <div className="space-y-4">
          <Input
            label="Task"
            placeholder="e.g., Book the rental car"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Description (optional)</label>
            <textarea
              placeholder="Details..."
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Task</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
