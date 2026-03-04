export type MemberRole = 'admin' | 'caregiver' | 'viewer'
export type ReactionType = 'thumbs_up' | 'heart'
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'bedtime'

export interface Profile {
  id: string
  full_name: string
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Circle {
  id: string
  name: string
  photo_url: string | null
  created_by: string
  created_at: string
  updated_at: string
}

export interface CircleMember {
  id: string
  circle_id: string
  user_id: string
  role: MemberRole
  joined_at: string
  profile?: Profile
}

export interface Medication {
  id: string
  circle_id: string
  name: string
  dosage: string
  frequency: string
  time_of_day: TimeOfDay[]
  notes: string | null
  is_active: boolean
  created_by: string
  created_at: string
}

export interface MedicationLog {
  id: string
  medication_id: string
  circle_id: string
  given_by: string
  given_at: string
  notes: string | null
  profile?: Profile
  medication?: Medication
}

export interface Note {
  id: string
  circle_id: string
  author_id: string
  content: string
  photo_url: string | null
  created_at: string
  profile?: Profile
  reactions?: NoteReaction[]
}

export interface NoteReaction {
  id: string
  note_id: string
  user_id: string
  type: ReactionType
  created_at: string
}

export interface Appointment {
  id: string
  circle_id: string
  title: string
  date_time: string
  location: string | null
  assigned_to: string | null
  notes: string | null
  created_by: string
  created_at: string
  assigned_profile?: Profile
}

export interface Task {
  id: string
  circle_id: string
  title: string
  description: string | null
  due_date: string | null
  assigned_to: string | null
  completed_by: string | null
  completed_at: string | null
  created_by: string
  created_at: string
  assigned_profile?: Profile
  completed_profile?: Profile
}

export type FeedItemType = 'medication_log' | 'note' | 'appointment' | 'task_completed' | 'member_joined'

export interface FeedItem {
  id: string
  type: FeedItemType
  circle_id: string
  created_at: string
  data: MedicationLog | Note | Appointment | Task | CircleMember
}
