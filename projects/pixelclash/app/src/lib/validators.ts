import { z } from "zod";

export const DisplayNameSchema = z
  .string()
  .min(2, "Display name must be at least 2 characters")
  .max(20, "Display name must be 20 characters or fewer")
  .regex(/^[a-zA-Z0-9_-]+$/, "Only letters, numbers, underscores, and hyphens");

export const EmailSchema = z.string().email("Please enter a valid email address");

export const PasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password is too long");

export const SignupSchema = z.object({
  displayName: DisplayNameSchema,
  email: EmailSchema,
  password: PasswordSchema,
});

export const LoginSchema = z.object({
  email: EmailSchema,
  password: z.string().min(1, "Password is required"),
});

export const VoteSchema = z.object({
  matchId: z.string().uuid(),
  choice: z.enum(["player1", "player2"]),
});

export type SignupInput = z.infer<typeof SignupSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type VoteInput = z.infer<typeof VoteSchema>;
