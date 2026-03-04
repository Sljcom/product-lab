-- Game sessions
create table if not exists games (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  host_id uuid references profiles(id),
  deck_id uuid references decks(id),
  status text default 'lobby' check (status in ('lobby', 'playing', 'finished')),
  settings jsonb default '{}',
  current_question integer default 0,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz default now()
);

-- RLS
alter table games enable row level security;

create policy "Anyone can read games"
  on games for select
  using (true);

create policy "Authenticated users can create games"
  on games for insert
  with check (auth.uid() = host_id);

create policy "Hosts can update own games"
  on games for update
  using (auth.uid() = host_id);

-- Player participation in games
create table if not exists game_players (
  id uuid primary key default gen_random_uuid(),
  game_id uuid references games(id) on delete cascade not null,
  user_id uuid references profiles(id),
  display_name text not null,
  team_name text,
  score integer default 0,
  correct_count integer default 0,
  streak integer default 0,
  joined_at timestamptz default now()
);

-- RLS
alter table game_players enable row level security;

create policy "Anyone can read game players"
  on game_players for select
  using (true);

create policy "Anyone can join games"
  on game_players for insert
  with check (true);

create policy "Players can update own record"
  on game_players for update
  using (id = id);

-- Individual answers (for analytics)
create table if not exists game_answers (
  id uuid primary key default gen_random_uuid(),
  game_id uuid references games(id) on delete cascade not null,
  player_id uuid references game_players(id) on delete cascade not null,
  question_id uuid references questions(id),
  selected_index integer,
  is_correct boolean not null,
  answer_time_ms integer,
  points_awarded integer default 0,
  created_at timestamptz default now()
);

-- RLS
alter table game_answers enable row level security;

create policy "Anyone can read answers after game ends"
  on game_answers for select
  using (
    exists (
      select 1 from games
      where games.id = game_answers.game_id
      and games.status = 'finished'
    )
  );

create policy "Players can insert own answers"
  on game_answers for insert
  with check (true);

-- Indexes for performance
create index if not exists idx_games_code on games(code);
create index if not exists idx_games_status on games(status);
create index if not exists idx_game_players_game on game_players(game_id);
create index if not exists idx_game_answers_game on game_answers(game_id);
create index if not exists idx_decks_owner on decks(owner_id);
create index if not exists idx_decks_public on decks(is_public) where is_public = true;
create index if not exists idx_questions_deck on questions(deck_id);
