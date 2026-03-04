-- Create scans table
CREATE TABLE scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  repo_id UUID NOT NULL REFERENCES repos(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),

  -- Scores (0-100)
  ship_confidence_score INTEGER,
  security_score INTEGER,
  dependency_score INTEGER,
  maintainability_score INTEGER,
  test_coverage_score INTEGER,

  -- Grades (A-F)
  security_grade TEXT,
  dependency_grade TEXT,
  maintainability_grade TEXT,
  test_coverage_grade TEXT,

  -- Raw results (JSONB)
  security_findings JSONB DEFAULT '[]',
  dependency_findings JSONB DEFAULT '[]',
  maintainability_findings JSONB DEFAULT '[]',
  test_coverage_findings JSONB DEFAULT '[]',

  -- AI translations
  summary_text TEXT,

  -- Metadata
  scan_duration_ms INTEGER,
  triggered_by TEXT DEFAULT 'manual' CHECK (triggered_by IN ('manual', 'scheduled', 'webhook')),
  created_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_scans_repo_id ON scans(repo_id);
CREATE INDEX idx_scans_created_at ON scans(created_at DESC);

-- Enable RLS
ALTER TABLE scans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own scans" ON scans
  FOR SELECT USING (
    repo_id IN (SELECT id FROM repos WHERE user_id = auth.uid())
  );

CREATE POLICY "Users insert own scans" ON scans
  FOR INSERT WITH CHECK (
    repo_id IN (SELECT id FROM repos WHERE user_id = auth.uid())
  );
