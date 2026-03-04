import { z } from "zod";

export const createResourceSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long").trim(),
  description: z.string().max(1000).optional(),
  url: z.string().url("Invalid URL").optional(),
  category: z.string().max(50).optional(),
});

export type CreateResourceInput = z.infer<typeof createResourceSchema>;
