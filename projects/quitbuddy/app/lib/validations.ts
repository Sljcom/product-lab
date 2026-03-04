import { z } from 'zod';

export const habitSchema = z.object({
  name: z
    .string()
    .min(1, 'Habit name is required')
    .max(100, 'Keep it under 100 characters'),
  category: z.enum([
    'smoking',
    'alcohol',
    'social_media',
    'sugar',
    'gambling',
    'other',
  ]),
  quit_date: z.string().min(1, 'Quit date is required'),
  daily_cost_usd: z.number().min(0).max(9999).nullable(),
});

export type HabitFormData = z.infer<typeof habitSchema>;

export const checkInSchema = z.object({
  content: z
    .string()
    .min(1, 'Write something — even just one word!')
    .max(280, 'Keep it under 280 characters'),
  mood: z.enum(['great', 'struggling', 'neutral']),
  group_id: z.string().uuid(),
});

export type CheckInFormData = z.infer<typeof checkInSchema>;

export const signupSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be under 30 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores'),
  email: z.string().email('Enter a valid email').optional().or(z.literal('')),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type SignupFormData = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const groupSchema = z.object({
  name: z.string().min(1, 'Group name is required').max(60),
  habit_category: z.enum([
    'smoking',
    'alcohol',
    'social_media',
    'sugar',
    'gambling',
    'other',
  ]),
  is_private: z.boolean().default(false),
});

export type GroupFormData = z.infer<typeof groupSchema>;
