export type ContentCategory =
  | "social"
  | "news"
  | "entertainment"
  | "work"
  | "learning"
  | "shopping"
  | "other";

export const CATEGORIES: ContentCategory[] = [
  "social",
  "news",
  "entertainment",
  "work",
  "learning",
  "shopping",
  "other",
];

export interface CategoryConfig {
  label: string;
  color: string;
  icon: string;
}

export const CATEGORY_CONFIG: Record<ContentCategory, CategoryConfig> = {
  social: { label: "Social Media", color: "#ef4444", icon: "💬" },
  news: { label: "News", color: "#f59e0b", icon: "📰" },
  entertainment: { label: "Entertainment", color: "#8b5cf6", icon: "🎬" },
  work: { label: "Work", color: "#3b82f6", icon: "💼" },
  learning: { label: "Learning", color: "#10b981", icon: "📚" },
  shopping: { label: "Shopping", color: "#ec4899", icon: "🛒" },
  other: { label: "Other", color: "#6b7280", icon: "🌐" },
};
