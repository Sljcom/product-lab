import { z } from "zod/v4";

export const createPostSchema = z.object({
  topic_id: z.string().uuid("Invalid topic"),
  title: z.string().min(1, "Title is required").max(200, "Title is too long").trim(),
  body: z.string().min(1, "Post body is required").max(10000, "Post is too long"),
});

export const createCommentSchema = z.object({
  post_id: z.string().uuid("Invalid post"),
  body: z.string().min(1, "Comment is required").max(5000, "Comment is too long"),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
