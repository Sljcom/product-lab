import { z } from "zod";

export const campaignFormSchema = z.object({
  name: z
    .string()
    .min(1, "Campaign name is required")
    .max(100, "Campaign name must be 100 characters or less"),
  game_system: z.enum(["dnd5e", "pf2e", "generic"]),
  tone: z.enum([
    "high_fantasy",
    "dark",
    "humorous",
    "grimdark",
    "sci_fi_fantasy",
    "custom",
  ]),
  party_size: z
    .number()
    .int()
    .min(1, "Party size must be at least 1")
    .max(20, "Party size must be 20 or less"),
  party_level: z
    .number()
    .int()
    .min(1, "Party level must be at least 1")
    .max(30, "Party level must be 30 or less"),
  party_classes: z.array(z.string()).default([]),
  setting_description: z
    .string()
    .max(2000, "Setting description must be 2000 characters or less")
    .optional(),
  custom_tone: z
    .string()
    .max(200, "Custom tone must be 200 characters or less")
    .optional(),
});

export type CampaignFormValues = z.infer<typeof campaignFormSchema>;

export const npcGenerationSchema = z.object({
  role: z
    .string()
    .min(1, "Role is required")
    .max(100, "Role must be 100 characters or less"),
  mode: z.enum(["quick", "detailed"]),
  traits: z.array(z.string()).optional(),
  connections: z.array(z.string()).optional(),
});

export type NpcGenerationValues = z.infer<typeof npcGenerationSchema>;

export const encounterGenerationSchema = z.object({
  difficulty: z.string().min(1, "Difficulty is required"),
  environment: z.string().optional(),
  narrativeContext: z
    .string()
    .max(1000, "Narrative context must be 1000 characters or less")
    .optional(),
});

export type EncounterGenerationValues = z.infer<
  typeof encounterGenerationSchema
>;

export const lootGenerationSchema = z.object({
  lootType: z.enum(["hoard", "individual", "shop"]),
  partyLevel: z
    .number()
    .int()
    .min(1, "Party level must be at least 1")
    .max(30, "Party level must be 30 or less")
    .optional(),
  theme: z
    .string()
    .max(200, "Theme must be 200 characters or less")
    .optional(),
});

export type LootGenerationValues = z.infer<typeof lootGenerationSchema>;

export const recapGenerationSchema = z.object({
  sessionNumber: z
    .number()
    .int()
    .min(1, "Session number must be at least 1"),
  rawNotes: z
    .string()
    .min(1, "Session notes are required")
    .max(5000, "Session notes must be 5000 characters or less"),
});

export type RecapGenerationValues = z.infer<typeof recapGenerationSchema>;

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
  displayName: z.string().optional(),
});

export type SignupValues = z.infer<typeof signupSchema>;
