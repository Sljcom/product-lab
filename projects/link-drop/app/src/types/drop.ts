export interface Drop {
  id: string;
  user_id: string;
  title: string;
  description: string;
  cover_url: string | null;
  is_public: boolean;
  position: number;
  created_at: string;
  updated_at: string;
  link_count?: number;
  follower_count?: number;
  owner?: Profile;
}

export interface Link {
  id: string;
  drop_id: string;
  user_id: string;
  url: string;
  title: string;
  description: string;
  og_image_url: string | null;
  favicon_url: string | null;
  domain: string;
  position: number;
  created_at: string;
  tags?: Tag[];
}

export interface Tag {
  id: string;
  name: string;
}

export interface LinkTag {
  link_id: string;
  tag_id: string;
}

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  created_at: string;
}

export interface Follow {
  follower_id: string;
  drop_id: string;
  created_at: string;
}

export interface OgMetadata {
  title: string;
  description: string;
  image: string | null;
  favicon: string | null;
  domain: string;
}
