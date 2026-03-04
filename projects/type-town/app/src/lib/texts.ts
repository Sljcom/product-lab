import type { TextPassage } from "@/types/text";

export const TEXT_PASSAGES: TextPassage[] = [
  // === QUOTES (short, 30-60 words) ===
  {
    id: "q-001",
    content: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families.",
    source: "Pride and Prejudice — Jane Austen",
    category: "quote",
    difficulty: "easy",
    wordCount: 52,
    charCount: 294,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-002",
    content: "In the beginning the Universe was created. This has made a lot of people very angry and been widely regarded as a bad move. Many were increasingly of the opinion that they had all made a big mistake in coming down from the trees in the first place.",
    source: "The Hitchhiker's Guide — Douglas Adams",
    category: "quote",
    difficulty: "easy",
    wordCount: 47,
    charCount: 252,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-003",
    content: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle. As with all matters of the heart, you'll know when you find it. And, like any great relationship, it just gets better and better as the years roll on.",
    source: "Steve Jobs — Stanford Commencement, 2005",
    category: "quote",
    difficulty: "easy",
    wordCount: 50,
    charCount: 261,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-004",
    content: "We choose to go to the Moon in this decade and do the other things, not because they are easy, but because they are hard; because that goal will serve to organize and measure the best of our energies and skills, because that challenge is one that we are willing to accept.",
    source: "John F. Kennedy — Rice Stadium, 1962",
    category: "quote",
    difficulty: "medium",
    wordCount: 49,
    charCount: 268,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-005",
    content: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness.",
    source: "A Tale of Two Cities — Charles Dickens",
    category: "quote",
    difficulty: "medium",
    wordCount: 44,
    charCount: 224,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-006",
    content: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away. The machine that is simplest produces the greatest effect. In anything at all, perfection is finally attained not when there is no longer anything to add.",
    source: "Antoine de Saint-Exupery",
    category: "quote",
    difficulty: "medium",
    wordCount: 44,
    charCount: 263,
    isDaily: false,
    dailyDate: null,
  },
  // === BOOKS (medium passages, 60-120 words) ===
  {
    id: "b-001",
    content: "All happy families are alike; each unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been a governess in their family, and she had announced to her husband that she could not go on living in the same house with him.",
    source: "Anna Karenina — Leo Tolstoy",
    category: "book",
    difficulty: "medium",
    wordCount: 64,
    charCount: 369,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-002",
    content: "It was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.",
    source: "1984 — George Orwell",
    category: "book",
    difficulty: "medium",
    wordCount: 53,
    charCount: 313,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-003",
    content: "Call me Ishmael. Some years ago, never mind how long precisely, having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.",
    source: "Moby-Dick — Herman Melville",
    category: "book",
    difficulty: "hard",
    wordCount: 56,
    charCount: 318,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-004",
    content: "Far out in the uncharted backwaters of the unfashionable end of the western spiral arm of the Galaxy lies a small unregarded yellow sun. Orbiting this at a distance of roughly ninety-two million miles is an utterly insignificant little blue green planet whose ape-descended life forms are so amazingly primitive that they still think digital watches are a pretty neat idea.",
    source: "The Hitchhiker's Guide to the Galaxy — Douglas Adams",
    category: "book",
    difficulty: "hard",
    wordCount: 61,
    charCount: 365,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-005",
    content: "Mr and Mrs Dursley, of number four, Privet Drive, were proud to say that they were perfectly normal, thank you very much. They were the last people you'd expect to be involved in anything strange or mysterious, because they just didn't hold with such nonsense.",
    source: "Harry Potter and the Philosopher's Stone — J.K. Rowling",
    category: "book",
    difficulty: "easy",
    wordCount: 44,
    charCount: 265,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-006",
    content: "The sky above the port was the color of television, tuned to a dead channel. It's not like I'm using, Case heard someone say, as he shouldered his way through the crowd around the door of the Chat. It's like my body's developed this massive drug deficiency. It was a Sprawl voice and a Sprawl joke.",
    source: "Neuromancer — William Gibson",
    category: "book",
    difficulty: "hard",
    wordCount: 55,
    charCount: 308,
    isDaily: false,
    dailyDate: null,
  },
  // === CODE SNIPPETS ===
  {
    id: "c-001",
    content: "function fibonacci(n: number): number { if (n <= 1) return n; let prev = 0; let curr = 1; for (let i = 2; i <= n; i++) { const next = prev + curr; prev = curr; curr = next; } return curr; }",
    source: "TypeScript — Fibonacci Sequence",
    category: "code",
    difficulty: "medium",
    wordCount: 38,
    charCount: 196,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "c-002",
    content: "def binary_search(arr, target): low, high = 0, len(arr) - 1 while low <= high: mid = (low + high) // 2 if arr[mid] == target: return mid elif arr[mid] < target: low = mid + 1 else: high = mid - 1 return -1",
    source: "Python — Binary Search",
    category: "code",
    difficulty: "medium",
    wordCount: 37,
    charCount: 208,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "c-003",
    content: "SELECT users.name, COUNT(orders.id) AS order_count, SUM(orders.total) AS total_spent FROM users LEFT JOIN orders ON users.id = orders.user_id WHERE users.created_at >= '2024-01-01' GROUP BY users.id, users.name HAVING COUNT(orders.id) > 5 ORDER BY total_spent DESC LIMIT 10;",
    source: "SQL — Top Customers Query",
    category: "code",
    difficulty: "hard",
    wordCount: 32,
    charCount: 274,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "c-004",
    content: "const fetchData = async (url: string): Promise<Response> => { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP error: ${response.status}`); } return response; } catch (error) { console.error('Fetch failed:', error); throw error; } };",
    source: "TypeScript — Async Fetch Wrapper",
    category: "code",
    difficulty: "easy",
    wordCount: 28,
    charCount: 264,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "c-005",
    content: "class Stack<T> { private items: T[] = []; push(item: T): void { this.items.push(item); } pop(): T | undefined { return this.items.pop(); } peek(): T | undefined { return this.items[this.items.length - 1]; } isEmpty(): boolean { return this.items.length === 0; } get size(): number { return this.items.length; } }",
    source: "TypeScript — Generic Stack",
    category: "code",
    difficulty: "medium",
    wordCount: 35,
    charCount: 293,
    isDaily: false,
    dailyDate: null,
  },
  // More quotes for variety
  {
    id: "q-007",
    content: "The most important thing in communication is hearing what isn't said. The art of reading between the lines is a lifelong quest, and it takes patience, empathy, and a willingness to be wrong about what you think you understand.",
    source: "Peter Drucker",
    category: "quote",
    difficulty: "easy",
    wordCount: 38,
    charCount: 219,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "q-008",
    content: "Any sufficiently advanced technology is indistinguishable from magic. The third law of prediction reminds us that what seems impossible today may be commonplace tomorrow. Our ancestors would consider our smartphones pure sorcery.",
    source: "Arthur C. Clarke — Profiles of the Future",
    category: "quote",
    difficulty: "hard",
    wordCount: 33,
    charCount: 226,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-007",
    content: "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.",
    source: "The Hobbit — J.R.R. Tolkien",
    category: "book",
    difficulty: "easy",
    wordCount: 52,
    charCount: 256,
    isDaily: false,
    dailyDate: null,
  },
  {
    id: "b-008",
    content: "It was a pleasure to burn. It was a special pleasure to see things eaten, to see things blackened and changed. With the brass nozzle in his fists, with this great python spitting its venomous kerosene upon the world, the blood pounded in his head, and his hands were the hands of some amazing conductor.",
    source: "Fahrenheit 451 — Ray Bradbury",
    category: "book",
    difficulty: "hard",
    wordCount: 52,
    charCount: 299,
    isDaily: false,
    dailyDate: null,
  },
];

export function getRandomPassage(category?: string, difficulty?: string): TextPassage {
  let filtered = TEXT_PASSAGES;
  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (difficulty) {
    filtered = filtered.filter((p) => p.difficulty === difficulty);
  }
  if (filtered.length === 0) {
    filtered = TEXT_PASSAGES;
  }
  return filtered[Math.floor(Math.random() * filtered.length)]!;
}

export function getDailyPassage(): TextPassage {
  const today = new Date().toISOString().split("T")[0]!;
  // Deterministic daily selection based on date hash
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) | 0;
  }
  const index = Math.abs(hash) % TEXT_PASSAGES.length;
  const passage = TEXT_PASSAGES[index]!;
  return { ...passage, isDaily: true, dailyDate: today };
}

export function getPassageById(id: string): TextPassage | undefined {
  return TEXT_PASSAGES.find((p) => p.id === id);
}
