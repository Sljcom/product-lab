import { z } from "zod/v4";

export const createResourceSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long").trim(),
  description: z.string().max(500, "Description is too long").optional(),
  url: z.url("Invalid URL").optional(),
  category: z.string().max(50).optional(),
});

export type CreateResourceInput = z.infer<typeof createResourceSchema>;
