import { useState } from 'react'
import { Activity, Plus, Pill, Calendar, MessageCircle, CheckSquare } from 'lucide-react'
import { EmptyState } from '@/components/EmptyState'
import { Button } from '@/components/Button'
import { Avatar } from '@/components/Avatar'
import { Badge } from '@/components/Badge'
import { CardSkeleton } from '@/components/Skeleton'
import { formatFeedDate } from '@/lib/format'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import { useFeed, useMedSummary } from '@/hooks/useFeed'
import { useAddNote } from '@/hooks/useNotes'
import type { FeedItem, FeedItemType } from '@/types/database'

const FEED_ICONS: Record<FeedItemType, typeof Activity> = {
  medication_log: Pill,
  note: MessageCircle,
  appointment: Calendar,
  task_completed: CheckSquare,
  member_joined: Activity,
}

const FEED_COLORS: Record<FeedItemType, string> = {
  medication_log: 'bg-teal-50 text-teal-600',
  note: 'bg-blue-50 text-blue-600',
  appointment: 'bg-amber-50 text-amber-600',
  task_completed: 'bg-emerald-50 text-emerald-600',
  member_joined: 'bg-purple-50 text-purple-600',
}

const DEMO_FEED: FeedItem[] = [
  {
    id: '1', type: 'medication_log', circle_id: 'demo',
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    data: {
      id: '1', medication_id: 'm1', circle_id: 'demo', given_by: 'demo-user',
      given_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(), notes: null,
      profile: { id: 'demo-user', full_name: 'Sarah Johnson', avatar_url: null, created_at: '', updated_at: '' },
      medication: { id: 'm1', circle_id: 'demo', name: 'Lisinopril', dosage: '10mg', frequency: 'once daily', time_of_day: ['morning'], notes: null, is_active: true, created_by: '', created_at: '' },
    },
  },
  {
    id: '2', type: 'note', circle_id: 'demo',
    created_at: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    data: {
      id: '2', circle_id: 'demo', author_id: 'demo-user-2',
      content: 'Mom had a good morning. She ate breakfast well and went for a short walk around the garden. Spirits are up today!',
      photo_url: null, created_at: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      profile: { id: 'demo-user-2', full_name: 'Marcus Johnson', avatar_url: null, created_at: '', updated_at: '' },
    },
  },
  {
    id: '3', type: 'task_completed', circle_id: 'demo',
    created_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    data: {
      id: '3', circle_id: 'demo', title: 'Pick up prescription from CVS', description: null,
      due_date: null, assigned_to: null, completed_by: 'demo-user',
      completed_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      created_by: 'demo-user-2', created_at: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
      completed_profile: { id: 'demo-user', full_name: 'Sarah Johnson', avatar_url: null, created_at: '', updated_at: '' },
    },
  },
]

function getFeedDescription(item: FeedItem): string {
  switch (item.type) {
    case 'medication_log': {
      const data = item.data as FeedItem['data'] & { profile?: { full_name: string }; medication?: { name: string; dosage: string } }
      return `${data.profile?.full_name || 'Someone'} gave ${data.medication?.name || 'medication'} (${data.medication?.dosage || ''})`
    }
    case 'note': {
      const data = item.data as { profile?: { full_name: string }; content: string }
      return `${data.profile?.full_name || 'Someone'} posted a note`
    }
    case 'task_completed': {
      const data = item.data as { completed_profile?: { full_name: string }; title: string }
      return `${data.completed_profile?.full_name || 'Someone'} completed "${data.title}"`
    }
    case 'appointment': {
      const data = item.data as { title: string }
      return `Appointment: ${data.title}`
    }
    case 'member_joined': {
      const data = item.data as { profile?: { full_name: string } }
      return `${data.profile?.full_name || 'Someone'} joined the circle`
    }
  }
}

function getFeedDetail(item: FeedItem): string | null {
  if (item.type === 'note') {
    return (item.data as { content: string }).content
  }
  return null
}

function getAuthorName(item: FeedItem): string {
  const data = item.data as { profile?: { full_name: string }; completed_profile?: { full_name: string } }
  return data.profile?.full_name || data.completed_profile?.full_name || 'User'
}

export function FeedPage() {
  const { profile } = useAuthStore()
  const { activeCircleId } = useUIStore()
  const { data: liveFeed, isLoading: feedLoading } = useFeed()
  const { data: medSummary } = useMedSummary()
  const addNote = useAddNote()
  const [noteText, setNoteText] = useState('')

  const isDemo = !activeCircleId
  const feedItems = isDemo ? DEMO_FEED : (liveFeed ?? [])
  const medGiven = isDemo ? 2 : (medSummary?.given ?? 0)
  const medTotal = isDemo ? 5 : (medSummary?.total ?? 0)
  const medRemaining = medTotal - medGiven

  function handleAddNote() {
    if (!noteText.trim() || isDemo) return
    addNote.mutate({ content: noteText.trim() }, {
      onSuccess: () => setNoteText(''),
    })
  }

  if (!isDemo && feedLoading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-stone-900">Activity Feed</h1>
          <p className="text-sm text-stone-500">
            Welcome back, {profile?.full_name || 'there'}
          </p>
        </div>
      </div>

      {/* Quick note composer */}
      <div className="flex gap-2 rounded-xl border border-stone-200 bg-white p-3">
        <input
          type="text"
          placeholder="Post a care note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
          className="min-w-0 flex-1 bg-transparent text-sm text-stone-800 placeholder:text-stone-400 outline-none"
        />
        <Button
          size="sm"
          onClick={handleAddNote}
          disabled={!noteText.trim() || addNote.isPending}
        >
          <Plus size={16} />
          Post
        </Button>
      </div>

      {/* Medication summary bar */}
      <div className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4">
        <div className="rounded-lg bg-teal-50 p-2.5">
          <Pill size={20} className="text-teal-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-stone-800">Today&apos;s Medications</p>
          <p className="text-xs text-stone-500">{medGiven} of {medTotal} given</p>
        </div>
        <div className="flex gap-1">
          {medGiven > 0 && <Badge variant="success">{medGiven} given</Badge>}
          {medRemaining > 0 && <Badge variant="warning">{medRemaining} remaining</Badge>}
        </div>
      </div>

      {/* Feed */}
      {feedItems.length === 0 ? (
        <EmptyState
          icon={<Activity size={48} />}
          title="No activity yet"
          description="Start by adding medications, posting notes, or creating tasks for your care circle."
          actionLabel="Add a Note"
          onAction={() => undefined}
        />
      ) : (
        <div className="space-y-3">
          {feedItems.map((item) => {
            const Icon = FEED_ICONS[item.type]
            const colorClasses = FEED_COLORS[item.type]
            const detail = getFeedDetail(item)

            return (
              <div
                key={item.id}
                className="rounded-xl border border-stone-200 bg-white p-4 transition-shadow hover:shadow-sm"
              >
                <div className="flex gap-3">
                  <Avatar name={getAuthorName(item)} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-stone-800">{getFeedDescription(item)}</p>
                      <div className={`shrink-0 rounded-lg p-1.5 ${colorClasses}`}>
                        <Icon size={14} />
                      </div>
                    </div>
                    {detail && (
                      <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{detail}</p>
                    )}
                    <p className="mt-1.5 text-xs text-stone-400">
                      {formatFeedDate(item.created_at)}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
