-- Create repos table
CREATE TABLE repos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  github_repo_id BIGINT NOT NULL,
  full_name TEXT NOT NULL,
  default_branch TEXT DEFAULT 'main',
  is_private BOOLEAN DEFAULT false,
  language TEXT,
  last_scanned_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_repos_user_id ON repos(user_id);
CREATE UNIQUE INDEX idx_repos_user_github ON repos(user_id, github_repo_id);

-- Enable RLS
ALTER TABLE repos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own repos" ON repos
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own repos" ON repos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own repos" ON repos
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users delete own repos" ON repos
  FOR DELETE USING (auth.uid() = user_id);
