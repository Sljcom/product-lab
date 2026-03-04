export type ItemType = "palette" | "frame" | "title" | "effect";

export interface ShopItem {
  id: string;
  type: ItemType;
  name: string;
  description: string;
  price_cents: number;
  stripe_price_id: string;
  preview_data: Record<string, unknown>;
  is_owned?: boolean;
}

export interface Purchase {
  id: string;
  user_id: string;
  item_id: string;
  stripe_payment_id: string;
  amount: number;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  item_id: string;
  item_type: ItemType;
  equipped: boolean;
}
