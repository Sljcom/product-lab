export type ProjectStatus = "active" | "completed" | "on_hold" | "cancelled";
export type TaskPriority = "low" | "medium" | "high";

export interface Project {
  id: string;
  user_id: string;
  client_id: string;
  document_id: string | null;
  title: string;
  description: string | null;
  status: ProjectStatus;
  columns: string[];
  start_date: string | null;
  deadline: string | null;
  created_at: string;
  updated_at: string;
  tasks?: Task[];
}

export interface Task {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  column_name: string;
  position: number;
  priority: TaskPriority;
  due_date: string | null;
  created_at: string;
  updated_at: string;
  time_entries?: TimeEntry[];
}

export interface TimeEntry {
  id: string;
  task_id: string;
  start_time: string;
  end_time: string | null;
  duration_minutes: number | null;
  notes: string | null;
  created_at: string;
}

export interface ProjectFormData {
  client_id: string;
  document_id?: string;
  title: string;
  description?: string;
  start_date?: string;
  deadline?: string;
}

export interface TaskFormData {
  title: string;
  description?: string;
  column_name: string;
  priority: TaskPriority;
  due_date?: string;
}
