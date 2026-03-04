import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Client, ClientFormData } from "@/types/client";

async function fetchClients(): Promise<Client[]> {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Client[];
}

async function fetchClient(id: string): Promise<Client> {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as Client;
}

async function createClient(formData: ClientFormData): Promise<Client> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("clients")
    .insert({ ...formData, user_id: user.id })
    .select()
    .single();
  if (error) throw error;
  return data as Client;
}

async function updateClient({ id, ...formData }: ClientFormData & { id: string }): Promise<Client> {
  const { data, error } = await supabase
    .from("clients")
    .update({ ...formData, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Client;
}

async function archiveClient(id: string): Promise<void> {
  const { error } = await supabase
    .from("clients")
    .update({ archived: true, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export function useClients() {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: ["clients"],
    queryFn: fetchClients,
  });

  const create = useMutation({
    mutationFn: createClient,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  const update = useMutation({
    mutationFn: updateClient,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  const archive = useMutation({
    mutationFn: archiveClient,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  return { list, create, update, archive };
}

export function useClient(id: string) {
  return useQuery({
    queryKey: ["clients", id],
    queryFn: () => fetchClient(id),
    enabled: !!id,
  });
}
