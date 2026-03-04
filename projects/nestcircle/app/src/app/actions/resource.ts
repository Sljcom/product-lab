"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createResourceSchema } from "@/schemas/resource";

interface ActionResult {
  error?: string;
}

export async function addResource(circleSlug: string, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", circleSlug)
    .single();

  if (!circle) return { error: "Circle not found" };

  const raw = {
    title: formData.get("title") as string,
    description: (formData.get("description") as string) || undefined,
    url: (formData.get("url") as string) || undefined,
    category: (formData.get("category") as string) || undefined,
  };

  const result = createResourceSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase
    .from("resources")
    .insert({
      circle_id: circle.id,
      added_by: user.id,
      title: result.data.title,
      description: result.data.description ?? null,
      url: result.data.url ?? null,
      file_url: null,
      category: result.data.category ?? null,
      is_pinned: false,
    });

  if (error) return { error: "Could not add resource." };

  revalidatePath(`/c/${circleSlug}/resources`);
  return {};
}

export async function togglePinResource(resourceId: string, circleSlug: string, isPinned: boolean): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is admin/owner
  const { data: resource } = await supabase.from("resources").select("circle_id").eq("id", resourceId).single();
  if (!resource) return { error: "Resource not found" };

  const { data: member } = await supabase
    .from("members")
    .select("role")
    .eq("circle_id", resource.circle_id)
    .eq("user_id", user.id)
    .single();

  if (!member || (member.role !== "owner" && member.role !== "admin")) {
    return { error: "Not authorized" };
  }

  const { error } = await supabase
    .from("resources")
    .update({ is_pinned: !isPinned })
    .eq("id", resourceId);

  if (error) return { error: "Could not update resource." };

  revalidatePath(`/c/${circleSlug}/resources`);
  return {};
}

export async function deleteResource(resourceId: string, circleSlug: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is the author or an admin/owner
  const { data: resource } = await supabase.from("resources").select("added_by, circle_id").eq("id", resourceId).single();
  if (!resource) return { error: "Resource not found" };

  if (resource.added_by !== user.id) {
    const { data: member } = await supabase
      .from("members")
      .select("role")
      .eq("circle_id", resource.circle_id)
      .eq("user_id", user.id)
      .single();

    if (!member || (member.role !== "owner" && member.role !== "admin")) {
      return { error: "Not authorized" };
    }
  }

  const { error } = await supabase
    .from("resources")
    .delete()
    .eq("id", resourceId);

  if (error) return { error: "Could not delete resource." };

  revalidatePath(`/c/${circleSlug}/resources`);
  return {};
}
