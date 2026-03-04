"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Release, Entry, ReleaseWithEntries, EntryCategory, SourceType } from "@/lib/database.types";

/** Get all releases for a project (with entries) */
export async function getProjectReleases(projectId: string): Promise<ReleaseWithEntries[]> {
  const supabase = await createServerSupabaseClient();

  const { data: releases } = await supabase
    .from("releases")
    .select("*, entries(*)")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  if (!releases) return [];

  return (releases as Array<Release & { entries: Entry[] }>).map((r) => ({
    ...r,
    entries: (r.entries ?? []).sort((a, b) => a.sort_order - b.sort_order),
  }));
}

/** Get public releases for a project (for public changelog pages) */
export async function getPublicReleases(
  username: string,
  projectSlug: string
): Promise<{
  project: { name: string; slug: string; github_repo_full_name: string } | null;
  releases: ReleaseWithEntries[];
}> {
  const supabase = await createServerSupabaseClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("github_username", username)
    .single();

  if (!profile) return { project: null, releases: [] };

  const { data: project } = await supabase
    .from("projects")
    .select("id, name, slug, github_repo_full_name, is_public")
    .eq("user_id", profile.id)
    .eq("slug", projectSlug)
    .eq("is_public", true)
    .single();

  if (!project) return { project: null, releases: [] };

  const { data: releases } = await supabase
    .from("releases")
    .select("*, entries(*)")
    .eq("project_id", project.id)
    .eq("is_draft", false)
    .order("published_at", { ascending: false });

  return {
    project: {
      name: project.name as string,
      slug: project.slug as string,
      github_repo_full_name: project.github_repo_full_name as string,
    },
    releases: ((releases ?? []) as Array<Release & { entries: Entry[] }>).map((r) => ({
      ...r,
      entries: (r.entries ?? []).sort((a, b) => a.sort_order - b.sort_order),
    })),
  };
}

/** Create a draft release with entries (from AI generation) */
export async function createRelease(
  projectId: string,
  version: string,
  entries: Array<{
    category: EntryCategory;
    title: string;
    description: string;
    sourceType: SourceType;
    sourceRef: string | null;
  }>
): Promise<Release> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: project } = await supabase
    .from("projects")
    .select("id, slug")
    .eq("id", projectId)
    .eq("user_id", user.id)
    .single();

  if (!project) throw new Error("Project not found");

  const { data: release, error: releaseError } = await supabase
    .from("releases")
    .insert({
      project_id: projectId,
      version,
      is_draft: true,
    })
    .select()
    .single();

  if (releaseError) {
    if (releaseError.code === "23505") {
      throw new Error(`Version ${version} already exists for this project.`);
    }
    throw new Error(releaseError.message);
  }

  if (entries.length > 0) {
    const { error: entriesError } = await supabase.from("entries").insert(
      entries.map((entry, index) => ({
        release_id: (release as Release).id,
        category: entry.category,
        title: entry.title,
        description: entry.description,
        sort_order: index,
        source_type: entry.sourceType,
        source_ref: entry.sourceRef,
      }))
    );

    if (entriesError) throw new Error(entriesError.message);
  }

  revalidatePath(`/dashboard/projects/${project.slug}`);
  return release as Release;
}

/** Publish a draft release */
export async function publishRelease(releaseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("releases")
    .update({
      is_draft: false,
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", releaseId);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
}

/** Delete a release */
export async function deleteRelease(releaseId: string, projectSlug: string) {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase
    .from("releases")
    .delete()
    .eq("id", releaseId);

  if (error) throw new Error(error.message);

  revalidatePath(`/dashboard/projects/${projectSlug}`);
}
