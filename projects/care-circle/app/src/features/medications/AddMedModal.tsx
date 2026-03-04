import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { clsx } from 'clsx'
import { Modal } from '@/components/Modal'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useAddMedication } from '@/hooks/useMedications'
import { addMedicationSchema, type AddMedicationFormData } from '@/lib/validators'
import { TIME_OF_DAY_LABELS } from '@/lib/constants'
import { useUIStore } from '@/stores/useUIStore'
import type { TimeOfDay } from '@/types/database'

const TIME_OPTIONS: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'bedtime']

export function AddMedModal() {
  const { closeModal } = useUIStore()
  const addMedication = useAddMedication()
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddMedicationFormData>({
    resolver: zodResolver(addMedicationSchema),
    defaultValues: { time_of_day: [] },
  })

  const selectedTimes = watch('time_of_day') ?? []

  function toggleTime(time: TimeOfDay) {
    const current = selectedTimes
    if (current.includes(time)) {
      setValue('time_of_day', current.filter((t) => t !== time), { shouldValidate: true })
    } else {
      setValue('time_of_day', [...current, time], { shouldValidate: true })
    }
  }

  function onSubmit(data: AddMedicationFormData) {
    addMedication.mutate(data, {
      onSuccess: () => closeModal(),
    })
  }

  return (
    <Modal modalKey="add-medication" title="Add Medication">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Medication Name"
          placeholder="e.g., Lisinopril"
          error={errors.name?.message}
          {...register('name')}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Dosage"
            placeholder="e.g., 10mg"
            error={errors.dosage?.message}
            {...register('dosage')}
          />
          <Input
            label="Frequency"
            placeholder="e.g., Once daily"
            error={errors.frequency?.message}
            {...register('frequency')}
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-stone-700">Time of Day</label>
          <div className="flex flex-wrap gap-2">
            {TIME_OPTIONS.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => toggleTime(time)}
                className={clsx(
                  'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  selectedTimes.includes(time)
                    ? 'bg-teal-600 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200',
                )}
              >
                {TIME_OF_DAY_LABELS[time]}
              </button>
            ))}
          </div>
          {errors.time_of_day && (
            <p className="text-xs text-red-600">{errors.time_of_day.message}</p>
          )}
        </div>

        <Input
          label="Notes (optional)"
          placeholder="e.g., Take with food"
          error={errors.notes?.message}
          {...register('notes')}
        />

        {addMedication.isError && (
          <p className="text-sm text-red-600">Failed to add medication. Please try again.</p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button type="submit" loading={addMedication.isPending}>
            Add Medication
          </Button>
        </div>
      </form>
    </Modal>
  )
}
