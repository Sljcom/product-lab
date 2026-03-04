import { Calendar, Plus, MapPin } from 'lucide-react'
import { Button } from '@/components/Button'
import { Avatar } from '@/components/Avatar'
import { EmptyState } from '@/components/EmptyState'
import { CardSkeleton } from '@/components/Skeleton'
import { formatAppointmentDate } from '@/lib/format'
import { useUIStore } from '@/stores/useUIStore'
import { useAppointments } from '@/hooks/useAppointments'
import { AddAppointmentModal } from './AddAppointmentModal'
import type { Profile } from '@/types/database'

const DEMO_APPOINTMENTS = [
  {
    id: '1', title: 'Dr. Chen — Cardiology Follow-up',
    date_time: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
    location: 'Valley Medical Center, Suite 304', assigned_to: 'demo-user',
    assigned_profile: { id: 'demo-user', full_name: 'Sarah Johnson', avatar_url: null, created_at: '', updated_at: '' },
    notes: 'Bring medication list and blood pressure log',
  },
  {
    id: '2', title: 'Physical Therapy Session',
    date_time: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
    location: 'RehabWorks, 123 Oak St', assigned_to: 'demo-user-2',
    assigned_profile: { id: 'demo-user-2', full_name: 'Marcus Johnson', avatar_url: null, created_at: '', updated_at: '' },
    notes: null,
  },
  {
    id: '3', title: 'Pharmacy Pickup — Monthly Prescriptions',
    date_time: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
    location: 'CVS Pharmacy, Main Street', assigned_to: null, assigned_profile: null, notes: null,
  },
]

export function CalendarPage() {
  const { activeCircleId, openModal } = useUIStore()
  const { data: liveAppointments, isLoading } = useAppointments()

  const isDemo = !activeCircleId
  const appointments = isDemo ? DEMO_APPOINTMENTS : (liveAppointments ?? [])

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
          <h1 className="font-heading text-2xl font-bold text-stone-900">Calendar</h1>
          <p className="text-sm text-stone-500">Upcoming appointments</p>
        </div>
        <Button size="sm" onClick={() => openModal('add-appointment')}>
          <Plus size={16} />
          Add Appointment
        </Button>
      </div>

      {appointments.length === 0 ? (
        <EmptyState
          icon={<Calendar size={48} />}
          title="No appointments scheduled"
          description="Add doctor visits, therapy sessions, and other appointments to keep everyone in the loop."
          actionLabel="Add Appointment"
          onAction={() => openModal('add-appointment')}
        />
      ) : (
        <div className="space-y-3">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="rounded-xl border border-stone-200 bg-white p-4 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-stone-800">{apt.title}</h3>
                  <p className="mt-1 text-sm text-teal-600 font-medium">
                    {formatAppointmentDate(apt.date_time)}
                  </p>
                  {apt.location && (
                    <p className="mt-1 flex items-center gap-1 text-sm text-stone-500">
                      <MapPin size={14} className="shrink-0" />
                      {apt.location}
                    </p>
                  )}
                  {apt.notes && (
                    <p className="mt-1.5 text-sm text-stone-500">{apt.notes}</p>
                  )}
                </div>
                {apt.assigned_profile && (
                  <div className="flex items-center gap-2 shrink-0">
                    <Avatar
                      name={(apt.assigned_profile as Profile).full_name}
                      imageUrl={(apt.assigned_profile as Profile).avatar_url}
                      size="sm"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <AddAppointmentModal />
    </div>
  )
}
