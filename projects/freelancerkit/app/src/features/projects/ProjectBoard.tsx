import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { useProject } from "./useProjects";
import ProjectColumn from "./ProjectColumn";
import TaskDetail from "./TaskDetail";
import type { Task, TaskPriority } from "@/types/project";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";

function ProjectBoard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { query, addTask, editTask, removeTask, startTimer, stopTimer } =
    useProject(id ?? "");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAddTask, setShowAddTask] = useState(false);
  const [addColumn, setAddColumn] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");

  if (query.isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  const project = query.data;
  if (!project) {
    return <p className="py-12 text-center text-gray-500">Project not found.</p>;
  }

  const columns: string[] =
    typeof project.columns === "string"
      ? (JSON.parse(project.columns) as string[])
      : project.columns;

  const tasks = project.tasks ?? [];
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.column_name === "Done").length;
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  function handleAddTask(columnName: string) {
    setAddColumn(columnName);
    setNewTaskTitle("");
    setShowAddTask(true);
  }

  function submitNewTask() {
    if (!newTaskTitle.trim()) return;
    addTask.mutate(
      {
        projectId: project!.id,
        title: newTaskTitle,
        column_name: addColumn,
        priority: "medium",
      },
      {
        onSuccess: () => {
          setShowAddTask(false);
          setNewTaskTitle("");
        },
      },
    );
  }

  function handleUpdateTask(
    updates: Partial<{
      title: string;
      description: string;
      column_name: string;
      priority: TaskPriority;
      due_date: string;
      id: string;
    }>,
  ) {
    if (!updates.id) return;
    editTask.mutate(updates as { id: string } & Partial<{ title: string; column_name: string; priority: TaskPriority }>, {
      onSuccess: () => {
        if (selectedTask && updates.id === selectedTask.id) {
          setSelectedTask({ ...selectedTask, ...updates });
        }
      },
    });
  }

  function handleDeleteTask() {
    if (!selectedTask) return;
    removeTask.mutate(selectedTask.id, {
      onSuccess: () => setSelectedTask(null),
    });
  }

  function handleStartTimer() {
    if (!selectedTask) return;
    startTimer.mutate(selectedTask.id);
  }

  function handleStopTimer(entryId: string) {
    stopTimer.mutate(entryId);
  }

  return (
    <div>
      <button
        onClick={() => navigate("/clients")}
        className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
        {project.description && (
          <p className="mt-1 text-sm text-gray-500">{project.description}</p>
        )}
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-primary-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-600">
            {progress}% complete
          </span>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => (
          <ProjectColumn
            key={col}
            name={col}
            tasks={tasks.filter((t) => t.column_name === col)}
            onAddTask={handleAddTask}
            onTaskClick={setSelectedTask}
          />
        ))}
      </div>

      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          columns={columns}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onStartTimer={handleStartTimer}
          onStopTimer={handleStopTimer}
          onClose={() => setSelectedTask(null)}
        />
      )}

      <Modal
        open={showAddTask}
        onClose={() => setShowAddTask(false)}
        title={`Add Task to "${addColumn}"`}
      >
        <div className="space-y-4">
          <Input
            label="Task Title"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="What needs to be done?"
            onKeyDown={(e) => {
              if (e.key === "Enter") submitNewTask();
            }}
            autoFocus
          />
          <Button
            onClick={submitNewTask}
            loading={addTask.isPending}
            disabled={!newTaskTitle.trim()}
            className="w-full"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default ProjectBoard;
