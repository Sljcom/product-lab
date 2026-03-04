export interface SocialLink {
  platform: "twitter" | "instagram" | "youtube" | "github" | "website" | string;
  url: string;
}

export interface Creator {
  id: string;
  displayName: string;
  slug: string;
  bio: string | null;
  category: string | null;
  profilePhotoUrl: string | null;
  socialLinks: SocialLink[];
  pageTheme: "light" | "dark" | "warm" | "minimal";
  monthlyGoal: number | null;
  goalLabel: string | null;
  showSupporterCount: boolean;
  showRecentSupporters: boolean;
  stripeAccountId: string | null;
  plan: "free" | "pro";
  createdAt: string;
}

export interface Tier {
  id: string;
  creatorId: string;
  name: string;
  description: string | null;
  price: number;
  benefits: string[];
  displayOrder: number;
  isActive: boolean;
  stripePriceId: string | null;
  createdAt: string;
  subscriberCount?: number;
}

export interface Post {
  id: string;
  creatorId: string;
  title: string;
  body: string;
  visibility: "public" | "supporters" | "tier";
  tierId: string | null;
  publishedAt: string | null;
  createdAt: string;
}

export interface Tip {
  id: string;
  creatorId: string;
  amount: number;
  platformFee: number | null;
  supporterName: string | null;
  supporterEmail: string | null;
  message: string | null;
  showPublicly: boolean;
  createdAt: string;
}

export interface Subscription {
  id: string;
  creatorId: string;
  tierId: string | null;
  supporterEmail: string;
  supporterName: string | null;
  showPublicly: boolean;
  status: "active" | "paused" | "cancelled";
  currentPeriodEnd: string | null;
  createdAt: string;
}

export interface PublicCreatorPage {
  creator: Creator;
  tiers: Tier[];
  posts: PostPreview[];
  stats: {
    activeSubscriberCount: number;
    currentMonthlyRevenue: number;
    recentSupporters: Array<{ name: string }>;
  };
}

export interface PostPreview {
  id: string;
  title: string;
  bodyPreview: string; // first 200 chars, only for gated posts
  visibility: "public" | "supporters" | "tier";
  tierId: string | null;
  publishedAt: string | null;
  isLocked: boolean;
}
