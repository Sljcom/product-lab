import { z } from "zod/v4";

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  displayName: z.string().min(1, "Display name is required").max(30),
});

export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
});

export const deckSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().max(500).optional().default(""),
  category: z.string().max(50).optional().default(""),
  is_public: z.boolean().default(false),
});

export const questionSchema = z.object({
  question_text: z.string().min(1, "Question is required").max(500),
  options: z.tuple([
    z.string().min(1, "Option A is required").max(200),
    z.string().min(1, "Option B is required").max(200),
    z.string().min(1, "Option C is required").max(200),
    z.string().min(1, "Option D is required").max(200),
  ]),
  correct_index: z.number().int().min(0).max(3),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
  time_limit: z.number().int().min(5).max(60).default(20),
});

export const quizGenerateSchema = z.object({
  topic: z.string().min(1, "Topic is required").max(200),
  count: z.number().int().min(5).max(30).default(10),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
});

export const gameSettingsSchema = z.object({
  time_limit: z.number().int().min(5).max(60).default(20),
  show_answers: z.boolean().default(true),
  team_mode: z.boolean().default(false),
  max_players: z.number().int().min(2).max(100).default(50),
});

export const joinGameSchema = z.object({
  code: z.string().length(6, "Game code must be 6 characters").toUpperCase(),
  displayName: z.string().min(1, "Display name is required").max(30),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type DeckInput = z.infer<typeof deckSchema>;
export type QuestionInput = z.infer<typeof questionSchema>;
export type QuizGenerateInput = z.infer<typeof quizGenerateSchema>;
export type GameSettingsInput = z.infer<typeof gameSettingsSchema>;
export type JoinGameInput = z.infer<typeof joinGameSchema>;
