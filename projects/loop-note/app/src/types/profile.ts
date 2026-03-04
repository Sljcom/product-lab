export interface Profile {
  id: string
  display_name: string | null
  is_pro: boolean
  stripe_customer_id: string | null
  streak_count: number
  last_entry_date: string | null
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_subscription_id: string | null
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  current_period_end: string
  created_at: string
}
