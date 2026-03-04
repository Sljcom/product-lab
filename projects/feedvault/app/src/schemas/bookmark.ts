import { z } from "zod";

export const addBookmarkSchema = z.object({
  url: z.string().url("Please enter a valid URL").max(2048),
  title: z.string().min(1).max(500).optional(),
  description: z.string().max(2000).optional(),
  is_read_later: z.boolean().optional(),
  collectionId: z.string().uuid().optional(),
});

export const updateBookmarkSchema = z.object({
  title: z.string().min(1).max(500).optional(),
  is_read_later: z.boolean().optional(),
  reading_progress: z.number().min(0).max(100).optional(),
});

export type AddBookmarkInput = z.infer<typeof addBookmarkSchema>;
export type UpdateBookmarkInput = z.infer<typeof updateBookmarkSchema>;
