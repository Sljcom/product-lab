import type { MoodType } from "@/types/entry";

export const MOOD_CONFIG: Record<
  MoodType,
  { label: string; emoji: string; color: string; bgColor: string }
> = {
  happy: {
    label: "Happy",
    emoji: "😊",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
  },
  sad: {
    label: "Sad",
    emoji: "😢",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
  },
  anxious: {
    label: "Anxious",
    emoji: "😰",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
  },
  calm: {
    label: "Calm",
    emoji: "😌",
    color: "text-teal-700",
    bgColor: "bg-teal-100",
  },
  angry: {
    label: "Angry",
    emoji: "😠",
    color: "text-red-700",
    bgColor: "bg-red-100",
  },
  excited: {
    label: "Excited",
    emoji: "🤩",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
  },
  grateful: {
    label: "Grateful",
    emoji: "🙏",
    color: "text-green-700",
    bgColor: "bg-green-100",
  },
  nostalgic: {
    label: "Nostalgic",
    emoji: "🥹",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
  },
  stressed: {
    label: "Stressed",
    emoji: "😤",
    color: "text-amber-700",
    bgColor: "bg-amber-100",
  },
  neutral: {
    label: "Neutral",
    emoji: "😐",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
  },
};

export const MOOD_CHART_COLORS: Record<MoodType, string> = {
  happy: "#eab308",
  sad: "#3b82f6",
  anxious: "#f97316",
  calm: "#14b8a6",
  angry: "#ef4444",
  excited: "#ec4899",
  grateful: "#22c55e",
  nostalgic: "#a855f7",
  stressed: "#f59e0b",
  neutral: "#6b7280",
};

export function getMoodConfig(mood: MoodType) {
  return MOOD_CONFIG[mood];
}
