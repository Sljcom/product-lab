import { z } from "zod";

export const searchSchema = z.object({
  q: z.string().min(1, "Search query is required").max(500),
  type: z.enum(["all", "articles", "bookmarks"]).optional().default("all"),
  page: z.coerce.number().int().min(1).optional().default(1),
  perPage: z.coerce.number().int().min(1).max(50).optional().default(20),
});

export type SearchInput = z.infer<typeof searchSchema>;
