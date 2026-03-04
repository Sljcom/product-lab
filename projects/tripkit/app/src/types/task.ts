export interface Task {
  id: string;
  trip_id: string;
  title: string;
  description: string;
  assignee_id: string | null;
  status: TaskStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type TaskStatus = "open" | "in_progress" | "done";

export const TASK_STATUSES: { value: TaskStatus; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export interface CreateTaskInput {
  trip_id: string;
  title: string;
  description?: string;
  assignee_id?: string;
}
