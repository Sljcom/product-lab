import { z } from "zod";

export const createPostSchema = z.object({
  topic_id: z.string().uuid("Invalid topic"),
  title: z.string().min(1, "Title is required").max(200, "Title too long").trim(),
  body: z.string().min(1, "Post body is required").max(10000, "Post too long"),
});

export const updatePostSchema = z.object({
  title: z.string().min(1).max(200).trim().optional(),
  body: z.string().min(1).max(10000).optional(),
});

export const createCommentSchema = z.object({
  body: z.string().min(1, "Comment cannot be empty").max(5000, "Comment too long"),
  parent_id: z.string().uuid().nullable().optional(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
