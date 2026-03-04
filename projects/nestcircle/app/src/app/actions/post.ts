"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createPostSchema, createCommentSchema } from "@/schemas/post";

interface ActionResult {
  error?: string;
  id?: string;
}

export async function createPost(circleSlug: string, formData: FormData): Promise<ActionResult> {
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
    topic_id: formData.get("topic_id") as string,
    title: formData.get("title") as string,
    body: formData.get("body") as string,
  };

  const result = createPostSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { data: post, error } = await supabase
    .from("posts")
    .insert({
      circle_id: circle.id,
      topic_id: result.data.topic_id,
      author_id: user.id,
      title: result.data.title,
      body: result.data.body,
      is_pinned: false,
    })
    .select("id")
    .single();

  if (error) return { error: "Could not create post." };

  revalidatePath(`/c/${circleSlug}`);
  return { id: post.id };
}

export async function togglePinPost(postId: string, circleSlug: string, isPinned: boolean): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is admin/owner of the circle this post belongs to
  const { data: post } = await supabase.from("posts").select("circle_id").eq("id", postId).single();
  if (!post) return { error: "Post not found" };

  const { data: member } = await supabase
    .from("members")
    .select("role")
    .eq("circle_id", post.circle_id)
    .eq("user_id", user.id)
    .single();

  if (!member || (member.role !== "owner" && member.role !== "admin")) {
    return { error: "Not authorized" };
  }

  const { error } = await supabase
    .from("posts")
    .update({ is_pinned: !isPinned })
    .eq("id", postId);

  if (error) return { error: "Could not update post." };

  revalidatePath(`/c/${circleSlug}`);
  return {};
}

export async function deletePost(postId: string, circleSlug: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is the author or an admin/owner
  const { data: post } = await supabase.from("posts").select("author_id, circle_id").eq("id", postId).single();
  if (!post) return { error: "Post not found" };

  if (post.author_id !== user.id) {
    const { data: member } = await supabase
      .from("members")
      .select("role")
      .eq("circle_id", post.circle_id)
      .eq("user_id", user.id)
      .single();

    if (!member || (member.role !== "owner" && member.role !== "admin")) {
      return { error: "Not authorized" };
    }
  }

  const { error } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId);

  if (error) return { error: "Could not delete post." };

  revalidatePath(`/c/${circleSlug}`);
  return {};
}

export async function createComment(
  postId: string,
  circleSlug: string,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const raw = {
    body: formData.get("body") as string,
    parent_id: (formData.get("parent_id") as string) || null,
  };

  const result = createCommentSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid input" };
  }

  const { error } = await supabase
    .from("comments")
    .insert({
      post_id: postId,
      author_id: user.id,
      body: result.data.body,
      parent_id: result.data.parent_id ?? null,
    });

  if (error) return { error: "Could not add comment." };

  revalidatePath(`/c/${circleSlug}`);
  return {};
}

export async function deleteComment(commentId: string, circleSlug: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  // Verify user is the author or an admin/owner
  const { data: comment } = await supabase.from("comments").select("author_id, post_id").eq("id", commentId).single();
  if (!comment) return { error: "Comment not found" };

  if (comment.author_id !== user.id) {
    // Get the circle_id from the post
    const { data: post } = await supabase.from("posts").select("circle_id").eq("id", comment.post_id).single();
    if (!post) return { error: "Post not found" };

    const { data: member } = await supabase
      .from("members")
      .select("role")
      .eq("circle_id", post.circle_id)
      .eq("user_id", user.id)
      .single();

    if (!member || (member.role !== "owner" && member.role !== "admin")) {
      return { error: "Not authorized" };
    }
  }

  const { error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId);

  if (error) return { error: "Could not delete comment." };

  revalidatePath(`/c/${circleSlug}`);
  return {};
}
