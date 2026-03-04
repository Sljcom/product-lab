import { z } from "zod";

export const signUpSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters"),
  displayName: z.string().min(1, "Display name is required").max(50).trim(),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const createChallengeSchema = z.object({
  title: z.string().min(1, "Title is required").max(100).trim(),
  description: z.string().max(500).trim().optional(),
  activity_type: z.enum([
    "steps",
    "running",
    "walking",
    "yoga",
    "pushups",
    "plank",
    "meditation",
    "custom",
  ]),
  custom_activity_name: z.string().max(50).trim().optional(),
  unit: z.enum(["steps", "minutes", "seconds", "reps", "custom"]),
  daily_goal: z.number().min(0).max(1000000).optional(),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().min(1, "End date is required"),
  is_public: z.boolean(),
});

export const logActivitySchema = z.object({
  challenge_id: z.string().uuid(),
  value: z.number().min(0, "Value must be positive").max(10000000),
  note: z.string().max(280).trim().optional(),
});

export const updateProfileSchema = z.object({
  display_name: z.string().min(1).max(50).trim(),
  bio: z.string().max(200).trim().optional(),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateChallengeInput = z.infer<typeof createChallengeSchema>;
export type LogActivityInput = z.infer<typeof logActivitySchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
