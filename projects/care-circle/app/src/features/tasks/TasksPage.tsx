import { CheckSquare, Plus, Circle, CheckCircle2, User } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '@/components/Button'
import { Avatar } from '@/components/Avatar'
import { Badge } from '@/components/Badge'
import { EmptyState } from '@/components/EmptyState'
import { CardSkeleton } from '@/components/Skeleton'
import { formatShortDate } from '@/lib/format'
import { useUIStore } from '@/stores/useUIStore'
import { useTasks, useCompleteTask, useClaimTask } from '@/hooks/useTasks'
import { useAuthStore } from '@/stores/useAuthStore'
import { AddTaskModal } from './AddTaskModal'
import type { Profile } from '@/types/database'

interface DemoTask {
  id: string
  title: string
  description: string | null
  due_date: string | null
  assigned_to: string | null
  assigned_profile: Profile | null
  completed_at: string | null
  completed_profile: Profile | null
}

const DEMO_TASKS: DemoTask[] = [
  {
    id: '1', title: 'Pick up prescription refill from CVS',
    description: 'Lisinopril and Metformin refills are ready',
    due_date: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString().split('T')[0],
    assigned_to: null, assigned_profile: null, completed_at: null, completed_profile: null,
  },
  {
    id: '2', title: 'Call insurance about PT coverage',
    description: 'Check if sessions 11-20 are covered under the current plan',
    due_date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString().split('T')[0],
    assigned_to: 'demo-user',
    assigned_profile: { id: 'demo-user', full_name: 'Sarah Johnson', avatar_url: null, created_at: '', updated_at: '' },
    completed_at: null, completed_profile: null,
  },
  {
    id: '3', title: 'Buy groceries for Mom', description: null,
    due_date: null, assigned_to: 'demo-user-2',
    assigned_profile: { id: 'demo-user-2', full_name: 'Marcus Johnson', avatar_url: null, created_at: '', updated_at: '' },
    completed_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    completed_profile: { id: 'demo-user-2', full_name: 'Marcus Johnson', avatar_url: null, created_at: '', updated_at: '' },
  },
]

export function TasksPage() {
  const { activeCircleId, openModal } = useUIStore()
  const { user } = useAuthStore()
  const { data: liveTasks, isLoading } = useTasks()
  const completeTask = useCompleteTask()
  const claimTask = useClaimTask()

  const isDemo = !activeCircleId
  const allTasks = isDemo ? DEMO_TASKS : (liveTasks ?? [])

  const openTasks = allTasks.filter((t) => !t.completed_at)
  const completedTasks = allTasks.filter((t) => t.completed_at)

  function handleComplete(taskId: string) {
    if (isDemo) return
    completeTask.mutate(taskId)
  }

  function handleClaim(taskId: string) {
    if (isDemo) return
    claimTask.mutate(taskId)
  }

  if (!isDemo && isLoading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-stone-900">Tasks</h1>
          <p className="text-sm text-stone-500">
            {openTasks.length} open, {completedTasks.length} completed
          </p>
        </div>
        <Button size="sm" onClick={() => openModal('add-task')}>
          <Plus size={16} />
          Add Task
        </Button>
      </div>

      {allTasks.length === 0 ? (
        <EmptyState
          icon={<CheckSquare size={48} />}
          title="No tasks yet"
          description="Create tasks for your care team — pick up prescriptions, make calls, buy groceries."
          actionLabel="Add First Task"
          onAction={() => openModal('add-task')}
        />
      ) : (
        <>
          {openTasks.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Open</h2>
              {openTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 transition-shadow hover:shadow-sm"
                >
                  <button
                    onClick={() => handleComplete(task.id)}
                    disabled={completeTask.isPending}
                    className="mt-0.5 shrink-0 text-stone-300 hover:text-teal-500 transition-colors"
                    aria-label={`Mark "${task.title}" as complete`}
                  >
                    <Circle size={22} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-stone-800">{task.title}</p>
                    {task.description && (
                      <p className="mt-0.5 text-sm text-stone-500">{task.description}</p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {task.due_date && (
                        <Badge variant="warning">Due {formatShortDate(task.due_date)}</Badge>
                      )}
                      {task.assigned_profile ? (
                        <span className="flex items-center gap-1 text-xs text-stone-500">
                          <Avatar name={(task.assigned_profile as Profile).full_name} size="sm" className="!h-5 !w-5 !text-[10px]" />
                          {(task.assigned_profile as Profile).full_name}
                        </span>
                      ) : (
                        <button
                          onClick={() => handleClaim(task.id)}
                          disabled={claimTask.isPending}
                          className="flex items-center gap-1 text-xs text-teal-600 hover:text-teal-700 transition-colors"
                          aria-label={`Claim task "${task.title}"`}
                        >
                          <User size={12} />
                          {!isDemo && user ? 'Claim' : 'Unassigned'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {completedTasks.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Completed</h2>
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className={clsx(
                    'flex items-start gap-3 rounded-xl border border-stone-200 bg-stone-50/50 p-4',
                  )}
                >
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-emerald-500" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-stone-500 line-through">{task.title}</p>
                    {task.completed_profile && (
                      <p className="mt-1 text-xs text-stone-400">
                        Completed by {(task.completed_profile as Profile).full_name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <AddTaskModal />
    </div>
  )
}
