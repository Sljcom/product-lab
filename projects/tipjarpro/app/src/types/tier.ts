export interface Tier {
  id: string;
  creator_id: string;
  name: string;
  description: string | null;
  price: number;
  benefits: string[];
  display_order: number;
  is_active: boolean;
  stripe_price_id: string | null;
  created_at: string;
  subscriber_count?: number;
}

export interface CreateTierInput {
  name: string;
  description?: string;
  price: number;
  benefits: string[];
}

export interface UpdateTierInput extends Partial<CreateTierInput> {
  is_active?: boolean;
  display_order?: number;
}
