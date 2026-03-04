-- Quiz decks
create table if not exists decks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  category text,
  is_public boolean default false,
  question_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS
alter table decks enable row level security;

create policy "Anyone can read public decks"
  on decks for select
  using (is_public = true or auth.uid() = owner_id);

create policy "Owners can insert decks"
  on decks for insert
  with check (auth.uid() = owner_id);

create policy "Owners can update own decks"
  on decks for update
  using (auth.uid() = owner_id);

create policy "Owners can delete own decks"
  on decks for delete
  using (auth.uid() = owner_id);

-- Questions within decks
create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid references decks(id) on delete cascade not null,
  question_text text not null,
  options jsonb not null,
  correct_index integer not null check (correct_index >= 0 and correct_index <= 3),
  difficulty text default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  time_limit integer default 20 check (time_limit >= 5 and time_limit <= 60),
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- RLS
alter table questions enable row level security;

create policy "Questions follow deck access"
  on questions for select
  using (
    exists (
      select 1 from decks
      where decks.id = questions.deck_id
      and (decks.is_public = true or decks.owner_id = auth.uid())
    )
  );

create policy "Deck owners can insert questions"
  on questions for insert
  with check (
    exists (
      select 1 from decks
      where decks.id = questions.deck_id
      and decks.owner_id = auth.uid()
    )
  );

create policy "Deck owners can update questions"
  on questions for update
  using (
    exists (
      select 1 from decks
      where decks.id = questions.deck_id
      and decks.owner_id = auth.uid()
    )
  );

create policy "Deck owners can delete questions"
  on questions for delete
  using (
    exists (
      select 1 from decks
      where decks.id = questions.deck_id
      and decks.owner_id = auth.uid()
    )
  );

-- Helper function to update question count
create or replace function update_question_count(deck_id_input uuid)
returns void as $$
begin
  update decks
  set question_count = (
    select count(*) from questions where deck_id = deck_id_input
  ),
  updated_at = now()
  where id = deck_id_input;
end;
$$ language plpgsql security definer;
