import { z } from "zod";

export const createCollectionSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
});

export const updateCollectionSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).nullable().optional(),
});

export const addCollectionItemSchema = z.object({
  articleId: z.string().uuid().optional(),
  bookmarkId: z.string().uuid().optional(),
}).refine(
  (data) => !!data.articleId || !!data.bookmarkId,
  "Either articleId or bookmarkId is required"
);

export type CreateCollectionInput = z.infer<typeof createCollectionSchema>;
export type UpdateCollectionInput = z.infer<typeof updateCollectionSchema>;
export type AddCollectionItemInput = z.infer<typeof addCollectionItemSchema>;
