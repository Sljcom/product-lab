"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Project, Profile, ProjectWithStats } from "@/lib/database.types";
import { PLAN_LIMITS } from "@/lib/database.types";

/** Get current user's profile */
export async function getProfile(): Promise<Profile | null> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data as Profile | null;
}

/** Get all projects for the current user with stats */
export async function getProjects(): Promise<ProjectWithStats[]> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (!projects || projects.length === 0) return [];

  const projectsWithStats: ProjectWithStats[] = await Promise.all(
    (projects as Project[]).map(async (project) => {
      const { data: releases } = await supabase
        .from("releases")
        .select("id, version, published_at, view_count, is_draft")
        .eq("project_id", project.id)
        .order("created_at", { ascending: false });

      const publishedReleases = (releases ?? []).filter(
        (r: { is_draft: boolean }) => !r.is_draft
      );

      return {
        ...project,
        release_count: publishedReleases.length,
        view_count: publishedReleases.reduce(
          (sum: number, r: { view_count: number }) => sum + r.view_count,
          0
        ),
        last_release_date:
          (publishedReleases[0] as { published_at?: string } | undefined)
            ?.published_at ?? null,
        last_version:
          (publishedReleases[0] as { version?: string } | undefined)?.version ??
          null,
      };
    })
  );

  return projectsWithStats;
}

/** Get a single project by slug for the current user */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .eq("slug", slug)
    .single();

  return data as Project | null;
}

/** Create a new project (connect a GitHub repo) */
export async function createProject(formData: {
  name: string;
  slug: string;
  githubRepoFullName: string;
  githubRepoId: number;
  defaultBranch: string;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  // Check plan limits
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  const plan = (profile?.plan ?? "free") as keyof typeof PLAN_LIMITS;
  const limits = PLAN_LIMITS[plan];

  const { count } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  if ((count ?? 0) >= limits.maxProjects) {
    throw new Error(
      `Plan limit reached. ${plan} plan allows ${limits.maxProjects} project(s). Upgrade to add more.`
    );
  }

  const { error } = await supabase.from("projects").insert({
    user_id: user.id,
    name: formData.name,
    slug: formData.slug,
    github_repo_full_name: formData.githubRepoFullName,
    github_repo_id: formData.githubRepoId,
    default_branch: formData.defaultBranch,
  });

  if (error) {
    if (error.code === "23505") {
      throw new Error("This repository is already connected.");
    }
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  redirect(`/dashboard/projects/${formData.slug}`);
}

/** Delete a project */
export async function deleteProject(projectId: string) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
