-- CareCircle Database Schema
-- All tables with RLS policies

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view any profile" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================
-- CIRCLES
-- ============================================
CREATE TABLE circles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  photo_url TEXT,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE circles ENABLE ROW LEVEL SECURITY;

-- ============================================
-- CIRCLE_MEMBERS
-- ============================================
CREATE TYPE member_role AS ENUM ('admin', 'caregiver', 'viewer');

CREATE TABLE circle_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role member_role NOT NULL DEFAULT 'caregiver',
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(circle_id, user_id)
);

ALTER TABLE circle_members ENABLE ROW LEVEL SECURITY;

-- Users can see members of circles they belong to
CREATE POLICY "Members can view circle members" ON circle_members
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = circle_members.circle_id
        AND cm.user_id = auth.uid()
    )
  );

-- Admins can insert members
CREATE POLICY "Admins can add members" ON circle_members
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = circle_members.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role = 'admin'
    )
    OR NOT EXISTS (
      SELECT 1 FROM circle_members cm WHERE cm.circle_id = circle_members.circle_id
    )
  );

-- Circle policies (members only)
CREATE POLICY "Members can view their circles" ON circles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = circles.id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Auth users can create circles" ON circles
  FOR INSERT WITH CHECK (auth.uid() = created_by);

-- ============================================
-- MEDICATIONS
-- ============================================
CREATE TABLE medications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  frequency TEXT NOT NULL,
  time_of_day TEXT[] NOT NULL DEFAULT '{}',
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE medications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view medications" ON medications
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = medications.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers+ can create medications" ON medications
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = medications.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

CREATE POLICY "Caregivers+ can update medications" ON medications
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = medications.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

-- ============================================
-- MEDICATION_LOGS
-- ============================================
CREATE TABLE medication_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  medication_id UUID NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  given_by UUID NOT NULL REFERENCES profiles(id),
  given_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  notes TEXT
);

ALTER TABLE medication_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view logs" ON medication_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = medication_logs.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers+ can create logs" ON medication_logs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = medication_logs.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

-- ============================================
-- NOTES
-- ============================================
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id),
  content TEXT NOT NULL,
  photo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view notes" ON notes
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = notes.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers+ can create notes" ON notes
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = notes.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

-- ============================================
-- NOTE_REACTIONS
-- ============================================
CREATE TYPE reaction_type AS ENUM ('thumbs_up', 'heart');

CREATE TABLE note_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  type reaction_type NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(note_id, user_id, type)
);

ALTER TABLE note_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view reactions" ON note_reactions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM notes n
      JOIN circle_members cm ON cm.circle_id = n.circle_id
      WHERE n.id = note_reactions.note_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Circle members can react" ON note_reactions
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM notes n
      JOIN circle_members cm ON cm.circle_id = n.circle_id
      WHERE n.id = note_reactions.note_id AND cm.user_id = auth.uid()
    )
  );

-- ============================================
-- APPOINTMENTS
-- ============================================
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date_time TIMESTAMPTZ NOT NULL,
  location TEXT,
  assigned_to UUID REFERENCES profiles(id),
  notes TEXT,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view appointments" ON appointments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = appointments.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers+ can create appointments" ON appointments
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = appointments.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

CREATE POLICY "Caregivers+ can update appointments" ON appointments
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = appointments.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

-- ============================================
-- TASKS
-- ============================================
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE,
  assigned_to UUID REFERENCES profiles(id),
  completed_by UUID REFERENCES profiles(id),
  completed_at TIMESTAMPTZ,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Circle members can view tasks" ON tasks
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = tasks.circle_id AND cm.user_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers+ can create tasks" ON tasks
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = tasks.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

CREATE POLICY "Caregivers+ can update tasks" ON tasks
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM circle_members cm
      WHERE cm.circle_id = tasks.circle_id
        AND cm.user_id = auth.uid()
        AND cm.role IN ('admin', 'caregiver')
    )
  );

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_circle_members_circle ON circle_members(circle_id);
CREATE INDEX idx_circle_members_user ON circle_members(user_id);
CREATE INDEX idx_medications_circle ON medications(circle_id);
CREATE INDEX idx_medication_logs_circle ON medication_logs(circle_id);
CREATE INDEX idx_medication_logs_medication ON medication_logs(medication_id);
CREATE INDEX idx_medication_logs_given_at ON medication_logs(given_at);
CREATE INDEX idx_notes_circle ON notes(circle_id);
CREATE INDEX idx_notes_created_at ON notes(created_at);
CREATE INDEX idx_appointments_circle ON appointments(circle_id);
CREATE INDEX idx_appointments_date ON appointments(date_time);
CREATE INDEX idx_tasks_circle ON tasks(circle_id);
CREATE INDEX idx_tasks_completed ON tasks(completed_at);

-- ============================================
-- UPDATED_AT TRIGGER
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER circles_updated_at BEFORE UPDATE ON circles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
