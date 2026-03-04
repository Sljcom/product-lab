import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clsx } from 'clsx'
import { Logo } from '@/components/Logo'
import { CreateCircleStep } from './CreateCircleStep'
import { AddMedsStep } from './AddMedsStep'
import { InviteStep } from './InviteStep'

const STEPS = ['Create Circle', 'Add Medications', 'Invite Family'] as const

export function OnboardingFlow() {
  const [step, setStep] = useState(0)
  const [circleId, setCircleId] = useState<string | null>(null)
  const navigate = useNavigate()

  function handleCircleCreated(id: string) {
    setCircleId(id)
    setStep(1)
  }

  function handleMedsAdded() {
    setStep(2)
  }

  function handleFinish() {
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="flex h-14 items-center px-6 border-b border-stone-200 bg-white">
        <Logo size="sm" />
      </header>

      <div className="flex-1 flex flex-col items-center px-4 py-8">
        {/* Step indicator */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              {i > 0 && (
                <div
                  className={clsx(
                    'mx-2 h-px w-8',
                    i <= step ? 'bg-teal-500' : 'bg-stone-200',
                  )}
                />
              )}
              <div className="flex items-center gap-2">
                <div
                  className={clsx(
                    'flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors',
                    i < step
                      ? 'bg-teal-600 text-white'
                      : i === step
                        ? 'bg-teal-100 text-teal-700 ring-2 ring-teal-500'
                        : 'bg-stone-100 text-stone-400',
                  )}
                >
                  {i + 1}
                </div>
                <span
                  className={clsx(
                    'hidden text-sm font-medium sm:inline',
                    i === step ? 'text-stone-800' : 'text-stone-400',
                  )}
                >
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="w-full max-w-md">
          {step === 0 && (
            <CreateCircleStep onCreated={handleCircleCreated} />
          )}
          {step === 1 && circleId && (
            <AddMedsStep onNext={handleMedsAdded} />
          )}
          {step === 2 && circleId && (
            <InviteStep circleId={circleId} onFinish={handleFinish} />
          )}
        </div>
      </div>
    </div>
  )
}
