import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
  displayName: z.string().min(1, "Display name is required").max(100).optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(1, "Password is required").max(128),
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
});

export const newPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type NewPasswordInput = z.infer<typeof newPasswordSchema>;
