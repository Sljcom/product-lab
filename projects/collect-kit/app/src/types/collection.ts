export type Category = "cards" | "vinyl" | "toys" | "comics" | "sneakers";

export type Condition =
  | "mint"
  | "near-mint"
  | "excellent"
  | "good"
  | "fair"
  | "poor";

export interface CollectionItem {
  id: string;
  user_id: string;
  category: Category;
  name: string;
  description: string | null;
  condition: Condition | null;
  grade: string | null;
  purchase_price: number | null;
  purchase_date: string | null;
  estimated_value: number | null;
  photo_urls: string[];
  notes: string | null;
  for_trade: boolean;
  trade_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  category: Category;
  name: string;
  description: string | null;
  max_price: number | null;
  created_at: string;
}

export interface CollectionStats {
  totalItems: number;
  totalValue: number;
  categoryBreakdown: Record<Category, number>;
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "cards", label: "Trading Cards" },
  { value: "vinyl", label: "Vinyl Records" },
  { value: "toys", label: "Toys & Figures" },
  { value: "comics", label: "Comics" },
  { value: "sneakers", label: "Sneakers" },
];

export const CONDITIONS: { value: Condition; label: string }[] = [
  { value: "mint", label: "Mint" },
  { value: "near-mint", label: "Near Mint" },
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
];
