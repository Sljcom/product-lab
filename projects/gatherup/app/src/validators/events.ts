import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long").trim(),
  description: z.string().max(2000).trim().optional(),
  date_time: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
  location: z.string().max(500).trim().optional(),
  theme: z.enum([
    "birthday",
    "dinner",
    "gamenight",
    "holiday",
    "potluck",
    "bbq",
    "babyshower",
    "casual",
  ]),
  is_recurring: z.boolean().default(false),
  recurrence_rule: z.enum(["weekly", "biweekly", "monthly"]).nullable().optional(),
  dietary_enabled: z.boolean().default(true),
  potluck_items: z.array(z.string().min(1).max(200).trim()).optional(),
});

export const updateEventSchema = createEventSchema.partial().extend({
  id: z.string().uuid(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
