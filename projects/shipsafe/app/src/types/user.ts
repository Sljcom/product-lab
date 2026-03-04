export type PlanTier = "free" | "builder" | "pro";

export type UserType =
  | "solo-founder"
  | "indie-hacker"
  | "freelancer"
  | "developer"
  | "hobbyist";

export interface Profile {
  id: string;
  displayName: string | null;
  builderTool: string | null;
  userType: UserType | null;
  planTier: PlanTier;
  stripeCustomerId: string | null;
  scansThisMonth: number;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  status: "active" | "canceled" | "past_due";
  currentPeriodStart: string;
  currentPeriodEnd: string;
}
