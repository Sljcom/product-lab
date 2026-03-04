export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_pro: boolean;
  collection_public: boolean;
  created_at: string;
}

export interface PublicProfile extends Profile {
  item_count: number;
  total_value: number | null;
}
