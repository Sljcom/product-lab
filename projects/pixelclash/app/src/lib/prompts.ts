// Curated prompt library. In production these come from Supabase.
// This is a local fallback used when the DB is unavailable or during dev.

export interface Prompt {
  id: string;
  text: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
}

export const PROMPTS: Prompt[] = [
  // Animals - easy
  { id: "a1", text: "cat", category: "animals", difficulty: "easy" },
  { id: "a2", text: "dog", category: "animals", difficulty: "easy" },
  { id: "a3", text: "fish", category: "animals", difficulty: "easy" },
  { id: "a4", text: "bird", category: "animals", difficulty: "easy" },
  { id: "a5", text: "rabbit", category: "animals", difficulty: "easy" },
  // Animals - medium
  { id: "a6", text: "elephant", category: "animals", difficulty: "medium" },
  { id: "a7", text: "penguin", category: "animals", difficulty: "medium" },
  { id: "a8", text: "dragon", category: "animals", difficulty: "medium" },
  { id: "a9", text: "octopus", category: "animals", difficulty: "medium" },
  // Food - easy
  { id: "f1", text: "pizza", category: "food", difficulty: "easy" },
  { id: "f2", text: "cake", category: "food", difficulty: "easy" },
  { id: "f3", text: "apple", category: "food", difficulty: "easy" },
  { id: "f4", text: "burger", category: "food", difficulty: "easy" },
  // Food - medium
  { id: "f5", text: "sushi", category: "food", difficulty: "medium" },
  { id: "f6", text: "taco", category: "food", difficulty: "medium" },
  { id: "f7", text: "ice cream sundae", category: "food", difficulty: "medium" },
  // Nature - easy
  { id: "n1", text: "tree", category: "nature", difficulty: "easy" },
  { id: "n2", text: "flower", category: "nature", difficulty: "easy" },
  { id: "n3", text: "sun", category: "nature", difficulty: "easy" },
  { id: "n4", text: "moon", category: "nature", difficulty: "easy" },
  // Nature - medium
  { id: "n5", text: "volcano", category: "nature", difficulty: "medium" },
  { id: "n6", text: "sunset", category: "nature", difficulty: "medium" },
  { id: "n7", text: "waterfall", category: "nature", difficulty: "medium" },
  // Objects - easy
  { id: "o1", text: "house", category: "objects", difficulty: "easy" },
  { id: "o2", text: "car", category: "objects", difficulty: "easy" },
  { id: "o3", text: "star", category: "objects", difficulty: "easy" },
  { id: "o4", text: "heart", category: "objects", difficulty: "easy" },
  // Objects - medium
  { id: "o5", text: "spaceship", category: "objects", difficulty: "medium" },
  { id: "o6", text: "castle", category: "objects", difficulty: "medium" },
  { id: "o7", text: "robot", category: "objects", difficulty: "medium" },
  // Fantasy - medium
  { id: "fa1", text: "wizard", category: "fantasy", difficulty: "medium" },
  { id: "fa2", text: "unicorn", category: "fantasy", difficulty: "medium" },
  { id: "fa3", text: "potion", category: "fantasy", difficulty: "easy" },
  { id: "fa4", text: "sword", category: "fantasy", difficulty: "easy" },
  // Abstract - hard
  { id: "ab1", text: "chaos", category: "abstract", difficulty: "hard" },
  { id: "ab2", text: "melancholy", category: "abstract", difficulty: "hard" },
  { id: "ab3", text: "hope", category: "abstract", difficulty: "hard" },
  { id: "ab4", text: "infinity", category: "abstract", difficulty: "hard" },
];

export function getRandomPrompt(difficulty?: "easy" | "medium" | "hard"): Prompt {
  const pool = difficulty ? PROMPTS.filter((p) => p.difficulty === difficulty) : PROMPTS;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? PROMPTS[0]!;
}

export function getPromptById(id: string): Prompt | undefined {
  return PROMPTS.find((p) => p.id === id);
}
