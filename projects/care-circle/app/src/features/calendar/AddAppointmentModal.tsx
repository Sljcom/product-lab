import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Modal } from '@/components/Modal'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useAddAppointment } from '@/hooks/useAppointments'
import { useCircleMembers } from '@/hooks/useCircle'
import { addAppointmentSchema, type AddAppointmentFormData } from '@/lib/validators'
import { useUIStore } from '@/stores/useUIStore'

export function AddAppointmentModal() {
  const { closeModal } = useUIStore()
  const addAppointment = useAddAppointment()
  const { data: members } = useCircleMembers()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddAppointmentFormData & { assigned_to?: string }>({
    resolver: zodResolver(addAppointmentSchema),
  })

  function onSubmit(data: AddAppointmentFormData & { assigned_to?: string }) {
    addAppointment.mutate(data, {
      onSuccess: () => closeModal(),
    })
  }

  return (
    <Modal modalKey="add-appointment" title="Add Appointment">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Title"
          placeholder="e.g., Dr. Chen — Cardiology Follow-up"
          error={errors.title?.message}
          {...register('title')}
        />

        <Input
          label="Date & Time"
          type="datetime-local"
          error={errors.date_time?.message}
          {...register('date_time')}
        />

        <Input
          label="Location (optional)"
          placeholder="e.g., Valley Medical Center, Suite 304"
          error={errors.location?.message}
          {...register('location')}
        />

        <Input
          label="Notes (optional)"
          placeholder="e.g., Bring medication list"
          error={errors.notes?.message}
          {...register('notes')}
        />

        {members && members.length > 0 && (
          <div className="space-y-1">
            <label htmlFor="apt-assigned" className="block text-sm font-medium text-stone-700">
              Who&apos;s Handling This? (optional)
            </label>
            <select
              id="apt-assigned"
              className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              {...register('assigned_to')}
            >
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m.user_id} value={m.user_id}>
                  {m.profile?.full_name || 'Member'}
                </option>
              ))}
            </select>
          </div>
        )}

        {addAppointment.isError && (
          <p className="text-sm text-red-600">Failed to add appointment. Please try again.</p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button type="submit" loading={addAppointment.isPending}>
            Add Appointment
          </Button>
        </div>
      </form>
    </Modal>
  )
}
