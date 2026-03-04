-- Profiles table — stores user subscription status
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  is_pro boolean not null default false,
  pro_until timestamptz,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
