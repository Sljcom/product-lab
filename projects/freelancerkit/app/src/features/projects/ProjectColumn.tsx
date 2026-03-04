import { Plus } from "lucide-react";
import type { Task } from "@/types/project";
import TaskCard from "./TaskCard";

interface ProjectColumnProps {
  name: string;
  tasks: Task[];
  onAddTask: (columnName: string) => void;
  onTaskClick: (task: Task) => void;
}

function ProjectColumn({ name, tasks, onAddTask, onTaskClick }: ProjectColumnProps) {
  const sortedTasks = [...tasks].sort((a, b) => a.position - b.position);

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-100 p-3">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">
          {name}{" "}
          <span className="text-gray-400">({tasks.length})</span>
        </h3>
        <button
          onClick={() => onAddTask(name)}
          className="rounded-md p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {sortedTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick(task)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectColumn;
