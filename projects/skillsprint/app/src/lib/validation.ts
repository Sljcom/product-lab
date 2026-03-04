import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const signupSchema = z.object({
  displayName: z
    .string()
    .min(1, "Display name is required")
    .max(50, "Display name must be under 50 characters")
    .trim(),
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
