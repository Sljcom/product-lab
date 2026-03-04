"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createCircleSchema, updateCircleSchema } from "@/schemas/circle";
import { generateInviteCode } from "@/lib/utils";
import { CIRCLE_TEMPLATES } from "@/lib/constants";
import slugify from "slugify";

interface ActionResult {
  error?: string;
  slug?: string;
}

export async function createCircle(formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const raw = {
    name: formData.get("name") as string,
    description: formData.get("description") as string || undefined,
    category: formData.get("category") as string,
  };

  const result = createCircleSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { name, description, category } = result.data;
  const slug = slugify(name, { lower: true, strict: true });
  const inviteCode = generateInviteCode();

  const { data: circle, error: circleError } = await supabase
    .from("circles")
    .insert({
      name,
      slug,
      description: description ?? null,
      category,
      owner_id: user.id,
      invite_code: inviteCode,
      max_members: 50,
      cover_image_url: null,
    })
    .select("id, slug")
    .single();

  if (circleError) {
    if (circleError.code === "23505") {
      const newSlug = `${slug}-${inviteCode.slice(0, 4).toLowerCase()}`;
      const { data: retryCircle, error: retryError } = await supabase
        .from("circles")
        .insert({
          name,
          slug: newSlug,
          description: description ?? null,
          category,
          owner_id: user.id,
          invite_code: inviteCode,
          max_members: 50,
          cover_image_url: null,
        })
        .select("id, slug")
        .single();

      if (retryError) return { error: "Could not create circle. Try a different name." };
      return await setupCircle(supabase, retryCircle.id, retryCircle.slug, category, user.id);
    }
    return { error: "Could not create circle." };
  }

  return await setupCircle(supabase, circle.id, circle.slug, category, user.id);
}

async function setupCircle(
  supabase: Awaited<ReturnType<typeof createClient>>,
  circleId: string,
  slug: string,
  category: string,
  userId: string
): Promise<ActionResult> {
  await supabase.from("members").insert({
    circle_id: circleId,
    user_id: userId,
    role: "owner",
  });

  const template = CIRCLE_TEMPLATES[category] ?? CIRCLE_TEMPLATES["general"];
  if (template) {
    const topicsToInsert = template.topics.map((t, i) => ({
      circle_id: circleId,
      name: t.name,
      slug: t.slug,
      description: t.description,
      sort_order: i,
    }));

    const { data: topics } = await supabase
      .from("topics")
      .insert(topicsToInsert)
      .select("id, slug");

    if (topics && topics.length > 0 && template.welcomePost) {
      const firstTopic = topics[0];
      if (firstTopic) {
        await supabase.from("posts").insert({
          circle_id: circleId,
          topic_id: firstTopic.id,
          author_id: userId,
          title: template.welcomePost.title,
          body: template.welcomePost.body,
          is_pinned: true,
        });
      }
    }
  }

  await supabase.from("notification_preferences").insert({
    user_id: userId,
    circle_id: circleId,
    email_posts: true,
    email_events: true,
    email_reminders: true,
  });

  revalidatePath("/circles");
  return { slug };
}

export async function updateCircle(circleId: string, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is admin/owner of this circle
  const { data: member } = await supabase
    .from("members")
    .select("role")
    .eq("circle_id", circleId)
    .eq("user_id", user.id)
    .single();

  if (!member || (member.role !== "owner" && member.role !== "admin")) {
    return { error: "Not authorized" };
  }

  const raw = {
    name: formData.get("name") as string || undefined,
    description: formData.get("description") as string || undefined,
    category: formData.get("category") as string || undefined,
  };

  const result = updateCircleSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase
    .from("circles")
    .update(result.data)
    .eq("id", circleId);

  if (error) return { error: "Could not update circle." };

  revalidatePath(`/c/`);
  return {};
}

export async function joinCircle(circleId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("members").insert({
    circle_id: circleId,
    user_id: user.id,
    role: "member",
  });

  if (error) {
    if (error.code === "23505") return { error: "Already a member" };
    return { error: "Could not join circle." };
  }

  await supabase.from("notification_preferences").insert({
    user_id: user.id,
    circle_id: circleId,
    email_posts: true,
    email_events: true,
    email_reminders: true,
  });

  revalidatePath(`/c/`);
  return {};
}

export async function leaveCircle(circleId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  await supabase
    .from("notification_preferences")
    .delete()
    .eq("user_id", user.id)
    .eq("circle_id", circleId);

  const { error } = await supabase
    .from("members")
    .delete()
    .eq("circle_id", circleId)
    .eq("user_id", user.id);

  if (error) return { error: "Could not leave circle." };

  revalidatePath("/circles");
  return {};
}
