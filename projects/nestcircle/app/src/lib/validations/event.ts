import { z } from "zod/v4";

export const createEventSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long").trim(),
  description: z.string().max(5000, "Description is too long").optional(),
  location: z.string().max(500, "Location is too long").optional(),
  starts_at: z.string().min(1, "Start date is required"),
  ends_at: z.string().optional(),
});

export const rsvpSchema = z.object({
  event_id: z.string().uuid("Invalid event"),
  status: z.enum(["going", "maybe", "not_going"]),
});

export const guestRsvpSchema = z.object({
  event_id: z.string().uuid("Invalid event"),
  guest_name: z.string().min(1, "Name is required").max(100, "Name is too long").trim(),
  status: z.enum(["going", "maybe", "not_going"]),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
export type GuestRsvpInput = z.infer<typeof guestRsvpSchema>;
