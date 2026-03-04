export interface TradeInterest {
  id: string;
  from_user_id: string;
  item_id: string;
  message: string | null;
  status: "pending" | "accepted" | "declined";
  created_at: string;
}

export interface TradeListing {
  id: string;
  name: string;
  category: string;
  condition: string | null;
  estimated_value: number | null;
  trade_description: string | null;
  photo_urls: string[];
  user: {
    username: string;
    display_name: string | null;
    avatar_url: string | null;
  };
}
