import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Profile, ProfileFormData } from "@/types/profile";

async function fetchProfile(): Promise<Profile> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      const { data: created, error: createError } = await supabase
        .from("profiles")
        .insert({ id: user.id })
        .select()
        .single();
      if (createError) throw createError;
      return created as Profile;
    }
    throw error;
  }

  return data as Profile;
}

async function updateProfile(formData: ProfileFormData): Promise<Profile> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .update({ ...formData, updated_at: new Date().toISOString() })
    .eq("id", user.id)
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

async function exportAllData(): Promise<string> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const [profile, clients, documents, invoices, projects] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("clients").select("*").eq("user_id", user.id),
    supabase.from("documents").select("*").eq("user_id", user.id),
    supabase
      .from("invoices")
      .select("*, items:invoice_items(*), payments(*)")
      .eq("user_id", user.id),
    supabase
      .from("projects")
      .select("*, tasks(*, time_entries(*))")
      .eq("user_id", user.id),
  ]);

  return JSON.stringify(
    {
      exportDate: new Date().toISOString(),
      profile: profile.data,
      clients: clients.data,
      documents: documents.data,
      invoices: invoices.data,
      projects: projects.data,
    },
    null,
    2,
  );
}

async function deleteAccount(): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  await supabase.from("profiles").delete().eq("id", user.id);
  await supabase.auth.signOut();
}

export function useProfile() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });

  const update = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return { query, update };
}

export { exportAllData, deleteAccount };
