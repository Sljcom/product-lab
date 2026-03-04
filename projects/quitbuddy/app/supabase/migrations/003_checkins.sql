-- Check-ins table (group posts)
CREATE TABLE public.check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL CHECK (length(content) <= 280),
  mood TEXT CHECK (mood IN ('great', 'struggling', 'neutral')),
  is_crisis BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reactions table
CREATE TABLE public.reactions (
  check_in_id UUID NOT NULL REFERENCES public.check_ins(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('fist_bump', 'heart', 'strong')),
  PRIMARY KEY (check_in_id, user_id, reaction_type)
);

-- Index for fast feed queries
CREATE INDEX idx_check_ins_group_id ON public.check_ins(group_id, created_at DESC);
CREATE INDEX idx_check_ins_user_id ON public.check_ins(user_id);
