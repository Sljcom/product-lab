"use server";

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/** Export all user data as JSON (GDPR compliance) */
export async function exportUserData(): Promise<string> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id);

  const projectsWithData = await Promise.all(
    (projects ?? []).map(async (project) => {
      const { data: releases } = await supabase
        .from("releases")
        .select("*, entries(*)")
        .eq("project_id", (project as { id: string }).id)
        .order("created_at", { ascending: false });

      return { ...project, releases: releases ?? [] };
    })
  );

  const exportData = {
    exported_at: new Date().toISOString(),
    profile,
    projects: projectsWithData,
  };

  return JSON.stringify(exportData, null, 2);
}

/** Delete user account and all data (GDPR compliance) */
export async function deleteAccount() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error: profileError } = await supabase
    .from("profiles")
    .delete()
    .eq("id", user.id);

  if (profileError)
    throw new Error("Failed to delete account data: " + profileError.message);

  await supabase.auth.signOut();
  redirect("/");
}

/** Update user display name */
export async function updateDisplayName(displayName: string) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const trimmed = displayName.trim();
  if (!trimmed || trimmed.length > 50) {
    throw new Error("Display name must be 1-50 characters");
  }

  const { error } = await supabase
    .from("profiles")
    .update({ display_name: trimmed, updated_at: new Date().toISOString() })
    .eq("id", user.id);

  if (error) throw new Error(error.message);
}
