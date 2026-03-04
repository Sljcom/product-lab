import type { ActivityType, ChallengeUnit } from "@/types/challenge";
import type { BadgeDefinition, BadgeType } from "@/types/user";

export const ACTIVITY_TYPES: { value: ActivityType; label: string; icon: string; defaultUnit: ChallengeUnit }[] = [
  { value: "steps", label: "Steps", icon: "Footprints", defaultUnit: "steps" },
  { value: "running", label: "Running", icon: "Timer", defaultUnit: "minutes" },
  { value: "walking", label: "Walking", icon: "MapPin", defaultUnit: "minutes" },
  { value: "yoga", label: "Yoga", icon: "Heart", defaultUnit: "minutes" },
  { value: "pushups", label: "Push-ups", icon: "Dumbbell", defaultUnit: "reps" },
  { value: "plank", label: "Plank", icon: "Timer", defaultUnit: "seconds" },
  { value: "meditation", label: "Meditation", icon: "Brain", defaultUnit: "minutes" },
  { value: "custom", label: "Custom", icon: "Sparkles", defaultUnit: "minutes" },
];

export const CHALLENGE_UNITS: { value: ChallengeUnit; label: string }[] = [
  { value: "steps", label: "Steps" },
  { value: "minutes", label: "Minutes" },
  { value: "seconds", label: "Seconds" },
  { value: "reps", label: "Reps" },
  { value: "custom", label: "Custom" },
];

export const REACTION_EMOJIS = [
  { key: "fire" as const, emoji: "\u{1F525}", label: "Fire" },
  { key: "clap" as const, emoji: "\u{1F44F}", label: "Clap" },
  { key: "highfive" as const, emoji: "\u{1F64C}", label: "High Five" },
];

export const XP_VALUES = {
  LOG_ACTIVITY: 50,
  COMPLETE_CHALLENGE: 200,
  CREATE_CHALLENGE: 100,
  STREAK_7_DAYS: 150,
  STREAK_14_DAYS: 300,
  STREAK_30_DAYS: 500,
  INVITE_FRIEND: 75,
} as const;

export const BADGE_DEFINITIONS: Record<BadgeType, BadgeDefinition> = {
  first_challenge: {
    type: "first_challenge",
    name: "First Steps",
    description: "Joined your first challenge",
    icon: "\u{1F3C5}",
  },
  "7_day_streak": {
    type: "7_day_streak",
    name: "Week Warrior",
    description: "Maintained a 7-day activity streak",
    icon: "\u{1F525}",
  },
  "14_day_streak": {
    type: "14_day_streak",
    name: "Fortnight Fighter",
    description: "Maintained a 14-day activity streak",
    icon: "\u26A1",
  },
  "30_day_streak": {
    type: "30_day_streak",
    name: "Monthly Master",
    description: "Maintained a 30-day activity streak",
    icon: "\u{1F48E}",
  },
  challenge_creator: {
    type: "challenge_creator",
    name: "Challenge Creator",
    description: "Created your first challenge",
    icon: "\u2B50",
  },
  invite_5_friends: {
    type: "invite_5_friends",
    name: "Social Butterfly",
    description: "Got 5 friends to join your challenges",
    icon: "\u{1F465}",
  },
  "10_challenges_completed": {
    type: "10_challenges_completed",
    name: "Veteran",
    description: "Completed 10 challenges",
    icon: "\u{1F3C6}",
  },
  step_champion: {
    type: "step_champion",
    name: "Step Champion",
    description: "Won a steps challenge",
    icon: "\u{1F3C3}",
  },
  pushup_master: {
    type: "pushup_master",
    name: "Push-up Master",
    description: "Won a push-ups challenge",
    icon: "\u{1F4AA}",
  },
  yoga_warrior: {
    type: "yoga_warrior",
    name: "Yoga Warrior",
    description: "Completed a yoga challenge",
    icon: "\u{1F9D8}",
  },
};

export const CHALLENGE_TEMPLATES = [
  {
    title: "7-Day Plank Challenge",
    description: "Hold a plank every day for a week. Start small, build up!",
    activity_type: "plank" as ActivityType,
    unit: "seconds" as ChallengeUnit,
    daily_goal: 60,
    duration_days: 7,
  },
  {
    title: "30-Day Step Challenge",
    description: "Walk 10,000 steps every day for a month. Your body will thank you!",
    activity_type: "steps" as ActivityType,
    unit: "steps" as ChallengeUnit,
    daily_goal: 10000,
    duration_days: 30,
  },
  {
    title: "Push-Up Week",
    description: "Do push-ups every day for 7 days. Any amount counts!",
    activity_type: "pushups" as ActivityType,
    unit: "reps" as ChallengeUnit,
    daily_goal: 20,
    duration_days: 7,
  },
  {
    title: "14-Day Meditation",
    description: "Meditate for at least 5 minutes every day for two weeks.",
    activity_type: "meditation" as ActivityType,
    unit: "minutes" as ChallengeUnit,
    daily_goal: 5,
    duration_days: 14,
  },
];
