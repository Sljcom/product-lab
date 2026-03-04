import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Pill, Plus, ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useAddMedication } from '@/hooks/useMedications'
import { addMedicationSchema, type AddMedicationFormData } from '@/lib/validators'
import { TIME_OF_DAY_LABELS } from '@/lib/constants'
import type { TimeOfDay } from '@/types/database'

interface AddMedsStepProps {
  onNext: () => void
}

const TIME_OPTIONS: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'bedtime']

export function AddMedsStep({ onNext }: AddMedsStepProps) {
  const [addedMeds, setAddedMeds] = useState<string[]>([])
  const addMedication = useAddMedication()
  const {
    register,
    handleSubmit,
    reset,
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
      onSuccess: () => {
        setAddedMeds((prev) => [...prev, `${data.name} (${data.dosage})`])
        reset()
      },
    })
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
          <Pill size={32} className="text-teal-600" />
        </div>
        <h2 className="font-heading text-xl font-bold text-stone-900">
          Add Medications
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Add the medications your loved one takes. You can always add more later.
        </p>
      </div>

      {/* Added medications */}
      {addedMeds.length > 0 && (
        <div className="mb-4 space-y-2">
          {addedMeds.map((med, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              <Pill size={14} />
              {med}
            </div>
          ))}
        </div>
      )}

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

        <div className="flex gap-2">
          <Button
            type="submit"
            variant="secondary"
            className="flex-1"
            loading={addMedication.isPending}
          >
            <Plus size={16} />
            Add Medication
          </Button>
        </div>
      </form>

      <div className="mt-6 flex justify-end">
        <Button onClick={onNext} size="md">
          {addedMeds.length === 0 ? 'Skip for Now' : 'Continue'}
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  )
}
