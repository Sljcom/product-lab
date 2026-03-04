export type TextCategory = "book" | "code" | "quote";
export type TextDifficulty = "easy" | "medium" | "hard";

export interface TextPassage {
  id: string;
  content: string;
  source: string;
  category: TextCategory;
  difficulty: TextDifficulty;
  wordCount: number;
  charCount: number;
  isDaily: boolean;
  dailyDate: string | null;
}
