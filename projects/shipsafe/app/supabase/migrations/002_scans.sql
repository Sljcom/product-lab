-- Create scans table
create table public.scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  grade text not null,
  score integer not null check (score >= 0 and score <= 100),
  critical_count integer not null default 0,
  warning_count integer not null default 0,
  safe_count integer not null default 0,
  source_type text not null default 'paste' check (source_type in ('paste', 'upload', 'github')),
  file_count integer not null default 1,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.scans enable row level security;

-- Users can view their own scans
create policy "Users can view own scans"
  on public.scans for select
  using (auth.uid() = user_id);

-- Users can insert their own scans
create policy "Users can create scans"
  on public.scans for insert
  with check (auth.uid() = user_id);

-- Allow anonymous scans (user_id is null)
create policy "Anyone can create anonymous scans"
  on public.scans for insert
  with check (user_id is null);

-- Index for user scan history
create index idx_scans_user_id on public.scans(user_id);
create index idx_scans_created_at on public.scans(created_at desc);
