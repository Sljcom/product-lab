import { z } from "zod";

export const slugSchema = z
  .string()
  .min(3, "Slug must be at least 3 characters")
  .max(30, "Slug must be at most 30 characters")
  .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
  .refine((s) => !s.startsWith("-") && !s.endsWith("-"), "Slug cannot start or end with a hyphen");

export const creatorSignupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const onboardingProfileSchema = z.object({
  displayName: z.string().min(1, "Display name is required").max(60),
  slug: slugSchema,
  bio: z.string().max(500, "Bio must be at most 500 characters").optional(),
  category: z.enum(["artist", "developer", "writer", "podcaster", "streamer", "musician", "educator", "other"]).optional(),
  socialLinks: z
    .array(z.object({ platform: z.string(), url: z.string().url("Invalid URL") }))
    .max(4)
    .optional(),
});

export const goalSchema = z.object({
  monthlyGoal: z.number().positive("Goal must be positive").max(100000).optional(),
  goalLabel: z.string().max(100).optional(),
});

export const tierSchema = z.object({
  name: z.string().min(1, "Tier name is required").max(50),
  description: z.string().max(120).optional(),
  price: z.number().min(1, "Price must be at least $1").max(500),
  benefits: z.array(z.string().max(100)).max(4),
  displayOrder: z.number().int().min(0).optional(),
});

export const postSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  body: z.string().min(1, "Body is required"),
  visibility: z.enum(["public", "supporters", "tier"]),
  tierId: z.string().uuid().nullable().optional(),
});

export const tipSchema = z.object({
  creatorSlug: z.string(),
  amount: z.number().min(1, "Minimum tip is $1").max(10000),
  supporterName: z.string().max(60).optional(),
  supporterEmail: z.string().email().optional(),
  message: z.string().max(300).optional(),
  showPublicly: z.boolean().optional(),
});

export const subscribeSchema = z.object({
  creatorSlug: z.string(),
  tierId: z.string().uuid(),
  supporterEmail: z.string().email("Valid email is required"),
  supporterName: z.string().max(60).optional(),
  showPublicly: z.boolean().optional(),
});

export const creatorUpdateSchema = z.object({
  displayName: z.string().min(1).max(60).optional(),
  bio: z.string().max(500).optional(),
  category: z.string().optional(),
  profilePhotoUrl: z.string().url().optional(),
  socialLinks: z.array(z.object({ platform: z.string(), url: z.string().url() })).max(4).optional(),
  pageTheme: z.enum(["light", "dark", "warm", "minimal"]).optional(),
  monthlyGoal: z.number().positive().max(100000).nullable().optional(),
  goalLabel: z.string().max(100).nullable().optional(),
  showSupporterCount: z.boolean().optional(),
  showRecentSupporters: z.boolean().optional(),
});
