import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type {
  Project,
  ProjectFormData,
  Task,
  TaskFormData,
  TimeEntry,
} from "@/types/project";
import { DEFAULT_COLUMNS } from "@/lib/constants";

async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*, tasks(*)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Project[];
}

async function fetchProject(id: string): Promise<Project> {
  const { data, error } = await supabase
    .from("projects")
    .select("*, tasks(*, time_entries(*))")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as Project;
}

async function createProject(formData: ProjectFormData): Promise<Project> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("projects")
    .insert({
      ...formData,
      user_id: user.id,
      columns: JSON.stringify(DEFAULT_COLUMNS),
    })
    .select()
    .single();
  if (error) throw error;
  return data as Project;
}

async function createTask({
  projectId,
  ...formData
}: TaskFormData & { projectId: string }): Promise<Task> {
  const { data: existingTasks } = await supabase
    .from("tasks")
    .select("position")
    .eq("project_id", projectId)
    .eq("column_name", formData.column_name)
    .order("position", { ascending: false })
    .limit(1);

  const nextPosition =
    existingTasks && existingTasks.length > 0
      ? (existingTasks[0] as { position: number }).position + 1
      : 0;

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      ...formData,
      project_id: projectId,
      position: nextPosition,
    })
    .select()
    .single();
  if (error) throw error;
  return data as Task;
}

async function updateTask({
  id,
  ...updates
}: Partial<TaskFormData> & { id: string; position?: number }): Promise<void> {
  const { error } = await supabase
    .from("tasks")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw error;
}

async function startTimer(taskId: string): Promise<TimeEntry> {
  const { data, error } = await supabase
    .from("time_entries")
    .insert({
      task_id: taskId,
      start_time: new Date().toISOString(),
    })
    .select()
    .single();
  if (error) throw error;
  return data as TimeEntry;
}

async function stopTimer(entryId: string): Promise<void> {
  const endTime = new Date();
  const { data: entry } = await supabase
    .from("time_entries")
    .select("start_time")
    .eq("id", entryId)
    .single();

  if (!entry) throw new Error("Time entry not found");

  const startTime = new Date((entry as { start_time: string }).start_time);
  const durationMinutes = Math.round(
    (endTime.getTime() - startTime.getTime()) / 60000,
  );

  const { error } = await supabase
    .from("time_entries")
    .update({
      end_time: endTime.toISOString(),
      duration_minutes: durationMinutes,
    })
    .eq("id", entryId);
  if (error) throw error;
}

export function useProjects() {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  const create = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  return { list, create };
}

export function useProject(id: string) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["projects", id],
    queryFn: () => fetchProject(id),
    enabled: !!id,
  });

  const addTask = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  const editTask = useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  const removeTask = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  const start = useMutation({
    mutationFn: startTimer,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  const stop = useMutation({
    mutationFn: stopTimer,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects", id] });
    },
  });

  return { query, addTask, editTask, removeTask, startTimer: start, stopTimer: stop };
}
