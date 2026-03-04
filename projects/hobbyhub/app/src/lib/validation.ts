import { z } from "zod";
import {
  MAX_GROUP_NAME_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_EVENT_TITLE_LENGTH,
  MAX_BIO_LENGTH,
  MAX_LOCATION_LENGTH,
} from "./constants";

export const createGroupSchema = z.object({
  name: z.string().min(1, "Group name is required").max(MAX_GROUP_NAME_LENGTH).trim(),
  description: z.string().max(MAX_DESCRIPTION_LENGTH).trim().optional(),
  category: z.string().min(1, "Category is required"),
  location: z.string().min(1, "Location is required").max(MAX_LOCATION_LENGTH).trim(),
  is_public: z.boolean().default(true),
});

export const updateGroupSchema = createGroupSchema.partial();

export const createEventSchema = z.object({
  title: z.string().min(1, "Event title is required").max(MAX_EVENT_TITLE_LENGTH).trim(),
  description: z.string().max(MAX_DESCRIPTION_LENGTH).trim().optional(),
  location_name: z.string().max(MAX_LOCATION_LENGTH).trim().optional(),
  location_url: z.string().url().optional().or(z.literal("")),
  starts_at: z.string().min(1, "Start date/time is required"),
  ends_at: z.string().optional().or(z.literal("")),
  capacity: z.number().int().min(1).optional().nullable(),
  recurrence: z.enum(["none", "daily", "weekly", "biweekly", "monthly"]).default("none"),
  recurrence_end_date: z.string().optional().or(z.literal("")),
});

export const updateEventSchema = createEventSchema.partial();

export const updateProfileSchema = z.object({
  name: z.string().min(1, "Name is required").max(MAX_GROUP_NAME_LENGTH).trim(),
  bio: z.string().max(MAX_BIO_LENGTH).trim().optional(),
  location: z.string().max(MAX_LOCATION_LENGTH).trim().optional(),
});

export const rsvpSchema = z.object({
  status: z.enum(["going", "maybe", "not_going"]),
});

export type CreateGroupInput = z.infer<typeof createGroupSchema>;
export type UpdateGroupInput = z.infer<typeof updateGroupSchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
