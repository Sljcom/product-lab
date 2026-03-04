export type SubscriptionTier = "free" | "plus" | "pro";

export interface Profile {
  id: string;
  display_name: string;
  subscription_tier: SubscriptionTier;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  onboarding_completed: boolean;
  feed_count: number;
  bookmark_count: number;
  collection_count: number;
  created_at: string;
  updated_at: string;
}

export interface Feed {
  id: string;
  user_id: string;
  title: string;
  url: string;
  feed_url: string;
  description: string | null;
  favicon_url: string | null;
  folder: string | null;
  last_fetched_at: string | null;
  fetch_error: string | null;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: string;
  feed_id: string;
  user_id: string;
  title: string;
  url: string;
  author: string | null;
  content: string | null;
  summary: string | null;
  image_url: string | null;
  published_at: string | null;
  is_read: boolean;
  is_bookmarked: boolean;
  is_read_later: boolean;
  reading_progress: number;
  created_at: string;
  updated_at: string;
  feed?: Feed;
}

export interface Bookmark {
  id: string;
  user_id: string;
  title: string;
  url: string;
  description: string | null;
  image_url: string | null;
  favicon_url: string | null;
  content: string | null;
  is_read_later: boolean;
  reading_progress: number;
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  position: number;
  created_at: string;
  updated_at: string;
  item_count?: number;
}

export interface CollectionItem {
  id: string;
  collection_id: string;
  article_id: string | null;
  bookmark_id: string | null;
  position: number;
  created_at: string;
  article?: Article;
  bookmark?: Bookmark;
}

export interface ApiResponse<T> {
  data: T;
}

export interface ApiError {
  error: string;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

export const TIER_LIMITS = {
  free: {
    feeds: 50,
    bookmarks: 500,
    collections: 3,
    fullTextSearch: false,
    tags: false,
    highlights: false,
    offlineReading: false,
    newsletterToFeed: false,
    apiAccess: false,
  },
  plus: {
    feeds: Infinity,
    bookmarks: Infinity,
    collections: Infinity,
    fullTextSearch: true,
    tags: true,
    highlights: true,
    offlineReading: true,
    newsletterToFeed: true,
    apiAccess: true,
  },
  pro: {
    feeds: Infinity,
    bookmarks: Infinity,
    collections: Infinity,
    fullTextSearch: true,
    tags: true,
    highlights: true,
    offlineReading: true,
    newsletterToFeed: true,
    apiAccess: true,
  },
} as const;
