import { useMemo } from 'react'
import { Pill, Plus, Check, Clock } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'
import { EmptyState } from '@/components/EmptyState'
import { CardSkeleton } from '@/components/Skeleton'
import { TIME_OF_DAY_LABELS } from '@/lib/constants'
import { useUIStore } from '@/stores/useUIStore'
import { useMedications, useTodaysMedLogs, useMarkMedGiven } from '@/hooks/useMedications'
import { AddMedModal } from './AddMedModal'
import type { Medication, TimeOfDay } from '@/types/database'

const DEMO_MEDICATIONS: Medication[] = [
  { id: 'm1', circle_id: 'demo', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', time_of_day: ['morning'], notes: 'Take with food', is_active: true, created_by: '', created_at: '' },
  { id: 'm2', circle_id: 'demo', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', time_of_day: ['morning', 'evening'], notes: null, is_active: true, created_by: '', created_at: '' },
  { id: 'm3', circle_id: 'demo', name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', time_of_day: ['morning'], notes: null, is_active: true, created_by: '', created_at: '' },
  { id: 'm4', circle_id: 'demo', name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', time_of_day: ['afternoon'], notes: 'Baby aspirin', is_active: true, created_by: '', created_at: '' },
  { id: 'm5', circle_id: 'demo', name: 'Melatonin', dosage: '3mg', frequency: 'Once daily', time_of_day: ['bedtime'], notes: '30 min before bed', is_active: true, created_by: '', created_at: '' },
]

const DEMO_GIVEN_IDS = new Set(['m1', 'm2'])
const TIME_ORDER: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'bedtime']

export function MedicationsPage() {
  const { activeCircleId } = useUIStore()
  const { openModal } = useUIStore()
  const { data: liveMeds, isLoading: medsLoading } = useMedications()
  const { data: todayLogs, isLoading: logsLoading } = useTodaysMedLogs()
  const markGiven = useMarkMedGiven()

  const isDemo = !activeCircleId
  const meds = isDemo ? DEMO_MEDICATIONS : (liveMeds ?? [])
  const givenMedIds = useMemo(() => {
    if (isDemo) return DEMO_GIVEN_IDS
    return new Set((todayLogs ?? []).map((log) => log.medication_id))
  }, [isDemo, todayLogs])

  const groupedByTime = TIME_ORDER.map((time) => ({
    time,
    label: TIME_OF_DAY_LABELS[time],
    medications: meds.filter((m) => m.time_of_day.includes(time)),
  })).filter((group) => group.medications.length > 0)

  const givenCount = meds.filter((m) => givenMedIds.has(m.id)).length
  const totalCount = meds.length
  const loading = !isDemo && (medsLoading || logsLoading)

  function handleMarkGiven(medicationId: string) {
    if (isDemo) return
    markGiven.mutate({ medicationId })
  }

  if (loading) {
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-stone-900">Medications</h1>
          <p className="text-sm text-stone-500">
            {givenCount} of {totalCount} given today
          </p>
        </div>
        <Button size="sm" onClick={() => openModal('add-medication')}>
          <Plus size={16} />
          Add Medication
        </Button>
      </div>

      {/* Progress bar */}
      <div className="rounded-xl border border-stone-200 bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-stone-700">Today&apos;s Progress</span>
          <span className="text-stone-500">{givenCount}/{totalCount}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
          <div
            className="h-full rounded-full bg-teal-500 transition-all duration-500"
            style={{ width: `${totalCount > 0 ? (givenCount / totalCount) * 100 : 0}%` }}
          />
        </div>
      </div>

      {meds.length === 0 ? (
        <EmptyState
          icon={<Pill size={48} />}
          title="No medications added"
          description="Add your loved one's medications to track doses and keep everyone informed."
          actionLabel="Add First Medication"
          onAction={() => openModal('add-medication')}
        />
      ) : (
        <div className="space-y-6">
          {groupedByTime.map((group) => (
            <div key={group.time}>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <Clock size={14} />
                {group.label}
              </h2>
              <div className="space-y-2">
                {group.medications.map((med) => {
                  const given = givenMedIds.has(med.id)
                  return (
                    <div
                      key={`${med.id}-${group.time}`}
                      className={clsx(
                        'flex items-center gap-4 rounded-xl border bg-white p-4 transition-all',
                        given
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-stone-200 hover:shadow-sm',
                      )}
                    >
                      <button
                        onClick={() => handleMarkGiven(med.id)}
                        disabled={given || markGiven.isPending}
                        className={clsx(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all',
                          given
                            ? 'bg-emerald-500 text-white'
                            : 'border-2 border-stone-300 text-transparent hover:border-teal-400 hover:bg-teal-50',
                        )}
                        aria-label={given ? `${med.name} given` : `Mark ${med.name} as given`}
                      >
                        <Check size={20} />
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className={clsx(
                          'font-medium',
                          given ? 'text-stone-500 line-through' : 'text-stone-800',
                        )}>
                          {med.name}
                        </p>
                        <p className="text-sm text-stone-500">{med.dosage} &middot; {med.frequency}</p>
                        {med.notes && (
                          <p className="mt-0.5 text-xs text-stone-400">{med.notes}</p>
                        )}
                      </div>
                      {given ? (
                        <Badge variant="success">Given</Badge>
                      ) : (
                        <Badge variant="warning">Pending</Badge>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <AddMedModal />
    </div>
  )
}
