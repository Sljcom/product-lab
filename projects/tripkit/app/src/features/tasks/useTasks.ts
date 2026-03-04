import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/core/supabase/client";
import { db } from "@/core/db/dexie";
import { addToSyncQueue } from "@/core/db/sync";
import { useAuth } from "@/core/auth/useAuth";
import type { Task, CreateTaskInput, TaskStatus } from "@/types/task";

export function useTasks(tripId: string) {
  return useQuery<Task[]>({
    queryKey: ["tasks", tripId],
    queryFn: async () => {
      if (navigator.onLine) {
        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .eq("trip_id", tripId)
          .order("created_at", { ascending: false });

        if (!error && data) {
          const tasks = data as Task[];
          await db.tasks.where("trip_id").equals(tripId).delete();
          await db.tasks.bulkPut(tasks);
          return tasks;
        }
      }
      return db.tasks.where("trip_id").equals(tripId).reverse().sortBy("created_at");
    },
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (input: CreateTaskInput) => {
      if (!user) throw new Error("Not authenticated");
      const now = new Date().toISOString();

      const task: Task = {
        id: crypto.randomUUID(),
        trip_id: input.trip_id,
        title: input.title,
        description: input.description ?? "",
        assignee_id: input.assignee_id ?? null,
        status: "open",
        created_by: user.id,
        created_at: now,
        updated_at: now,
      };

      await db.tasks.put(task);

      if (navigator.onLine) {
        await supabase.from("tasks").insert(task);
      } else {
        addToSyncQueue({ table: "tasks", operation: "insert", data: task as unknown as Record<string, unknown> });
      }

      return task;
    },
    onSuccess: (task) => {
      void queryClient.invalidateQueries({ queryKey: ["tasks", task.trip_id] });
    },
  });
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, tripId, status }: { id: string; tripId: string; status: TaskStatus }) => {
      const now = new Date().toISOString();
      await db.tasks.update(id, { status, updated_at: now });

      if (navigator.onLine) {
        await supabase.from("tasks").update({ status, updated_at: now }).eq("id", id);
      } else {
        addToSyncQueue({ table: "tasks", operation: "update", data: { id, status, updated_at: now } });
      }

      return tripId;
    },
    onSuccess: (tripId) => {
      void queryClient.invalidateQueries({ queryKey: ["tasks", tripId] });
    },
  });
}
