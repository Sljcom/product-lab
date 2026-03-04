import { cn } from '@/lib/utils';

interface ReviewFormStepperProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS = ['Property', 'Ratings', 'Review', 'Verify'];

export default function ReviewFormStepper({ currentStep, totalSteps }: ReviewFormStepperProps) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const stepNum = i + 1;
        const done = stepNum < currentStep;
        const active = stepNum === currentStep;

        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  'size-8 rounded-full flex items-center justify-center font-heading font-bold text-sm transition-all',
                  done ? 'bg-verified-green text-white' :
                  active ? 'bg-radar-blue text-white ring-4 ring-sky-wash' :
                  'bg-pearl text-haze'
                )}
              >
                {done ? (
                  <svg className="size-4" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8 L6.5 11.5 L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : stepNum}
              </div>
              <span className={cn('text-xs font-heading font-medium hidden sm:block', active ? 'text-radar-blue' : done ? 'text-verified-green' : 'text-haze')}>
                {STEP_LABELS[i]}
              </span>
            </div>
            {i < totalSteps - 1 && (
              <div className={cn('flex-1 h-0.5 mx-2 mt-[-12px]', done ? 'bg-verified-green' : 'bg-mist')} />
            )}
          </div>
        );
      })}
    </div>
  );
}
