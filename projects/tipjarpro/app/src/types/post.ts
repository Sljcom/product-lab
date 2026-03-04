export interface Post {
  id: string;
  creator_id: string;
  title: string;
  body: string;
  visibility: "public" | "supporters" | "tier";
  tier_id: string | null;
  published_at: string | null;
  created_at: string;
}

export interface CreatePostInput {
  title: string;
  body: string;
  visibility: "public" | "supporters" | "tier";
  tier_id?: string | null;
  publish?: boolean;
}

export interface UpdatePostInput extends Partial<CreatePostInput> {}
