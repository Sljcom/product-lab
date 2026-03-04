import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Heart } from 'lucide-react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useCreateCircle } from '@/hooks/useCircle'
import { createCircleSchema, type CreateCircleFormData } from '@/lib/validators'

interface CreateCircleStepProps {
  onCreated: (circleId: string) => void
}

export function CreateCircleStep({ onCreated }: CreateCircleStepProps) {
  const createCircle = useCreateCircle()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCircleFormData>({
    resolver: zodResolver(createCircleSchema),
  })

  function onSubmit(data: CreateCircleFormData) {
    createCircle.mutate(
      { name: data.name },
      { onSuccess: (circle) => onCreated(circle.id) },
    )
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
          <Heart size={32} className="text-teal-600" />
        </div>
        <h2 className="font-heading text-xl font-bold text-stone-900">
          Create Your Care Circle
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Who are you coordinating care for? Enter their name to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Care Recipient's Name"
          placeholder="e.g., Mom, Dad, Grandma Helen"
          error={errors.name?.message}
          {...register('name')}
        />

        {createCircle.isError && (
          <p className="text-sm text-red-600">
            Something went wrong. Please try again.
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={createCircle.isPending}
        >
          Create Circle
        </Button>
      </form>
    </div>
  )
}
