import { z } from "zod";

export const createCircleSchema = z.object({
  name: z.string().min(1, "Circle name is required").max(100, "Name too long").trim(),
  description: z.string().max(500, "Description too long").optional(),
  category: z.enum(["book-club", "running", "craft", "study", "neighborhood", "general"]),
});

export const updateCircleSchema = z.object({
  name: z.string().min(1, "Circle name is required").max(100).trim().optional(),
  description: z.string().max(500).optional(),
  category: z.enum(["book-club", "running", "craft", "study", "neighborhood", "general"]).optional(),
  cover_image_url: z.string().url().nullable().optional(),
});

export type CreateCircleInput = z.infer<typeof createCircleSchema>;
export type UpdateCircleInput = z.infer<typeof updateCircleSchema>;
