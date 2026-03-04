-- GigLedger initial database schema
-- Run this in Supabase SQL editor to set up the database

-- Enable RLS on auth.users is automatic

-- Tax profile per user
create table if not exists public.tax_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade unique,
  filing_status text not null default 'single'
    check (filing_status in ('single', 'mfj', 'hoh')),
  w2_income_estimate numeric(12,2) not null default 0,
  state text not null default 'CA',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.tax_profiles enable row level security;

create policy "Users can only access their own tax profile"
  on public.tax_profiles
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Income sources
create table if not exists public.income_sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  source_type text not null default 'other'
    check (source_type in ('rideshare', 'delivery', 'freelance', 'marketplace', 'other')),
  archived_at timestamptz,
  created_at timestamptz default now()
);

alter table public.income_sources enable row level security;

create policy "Users can only access their own income sources"
  on public.income_sources
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index idx_income_sources_user_id on public.income_sources(user_id);

-- Income entries
create table if not exists public.income_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source_id uuid not null references public.income_sources(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  date date not null,
  note text,
  created_at timestamptz default now()
);

alter table public.income_entries enable row level security;

create policy "Users can only access their own income entries"
  on public.income_entries
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index idx_income_entries_user_id on public.income_entries(user_id);
create index idx_income_entries_date on public.income_entries(date desc);
create index idx_income_entries_source_id on public.income_entries(source_id);

-- Expense entries
create table if not exists public.expense_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null
    check (category in ('vehicle', 'phone', 'supplies', 'equipment', 'platform_fee', 'home_office', 'other')),
  amount numeric(12,2) not null check (amount > 0),
  date date not null,
  note text,
  receipt_url text,
  created_at timestamptz default now()
);

alter table public.expense_entries enable row level security;

create policy "Users can only access their own expense entries"
  on public.expense_entries
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index idx_expense_entries_user_id on public.expense_entries(user_id);
create index idx_expense_entries_date on public.expense_entries(date desc);

-- Mileage entries
create table if not exists public.mileage_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  miles numeric(8,1) not null check (miles > 0),
  date date not null,
  purpose text not null default 'Business - Delivery',
  created_at timestamptz default now()
);

alter table public.mileage_entries enable row level security;

create policy "Users can only access their own mileage entries"
  on public.mileage_entries
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index idx_mileage_entries_user_id on public.mileage_entries(user_id);
create index idx_mileage_entries_date on public.mileage_entries(date desc);

-- Subscriptions (managed by Stripe webhooks)
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade unique,
  stripe_customer_id text not null,
  stripe_subscription_id text,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'past_due')),
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.subscriptions enable row level security;

create policy "Users can only read their own subscription"
  on public.subscriptions
  for select
  using (auth.uid() = user_id);

-- Only service role can modify subscriptions (via Stripe webhooks)
create policy "Service role can manage subscriptions"
  on public.subscriptions
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- Function: auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tax_profiles_updated_at
  before update on public.tax_profiles
  for each row execute function public.handle_updated_at();

create trigger subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.handle_updated_at();
