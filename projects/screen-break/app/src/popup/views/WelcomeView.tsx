import { Lock, Clock, Shield } from "lucide-react";
import Logo from "../../components/illustrations/Logo.tsx";
import { setFirstRunComplete } from "../../shared/storage-api.ts";

interface WelcomeViewProps {
  onComplete: () => void;
}

function WelcomeView({ onComplete }: WelcomeViewProps) {
  async function handleStart() {
    await setFirstRunComplete();
    onComplete();
  }

  return (
    <div className="flex flex-col items-center px-6 py-8">
      {/* Welcome illustration */}
      <svg viewBox="0 0 120 100" className="mb-6 h-20 w-28" fill="none">
        {/* Browser window */}
        <rect
          x="20"
          y="10"
          width="80"
          height="55"
          rx="6"
          stroke="var(--color-primary)"
          strokeWidth="2"
          fill="var(--color-surface)"
        />
        <rect
          x="20"
          y="10"
          width="80"
          height="12"
          rx="6"
          fill="var(--color-primary)"
          opacity="0.15"
        />
        <circle cx="30" cy="16" r="2" fill="var(--color-error)" opacity="0.6" />
        <circle cx="37" cy="16" r="2" fill="var(--color-warning)" opacity="0.6" />
        <circle cx="44" cy="16" r="2" fill="var(--color-success)" opacity="0.6" />
        {/* Sprout growing from browser */}
        <path
          d="M60 55 L60 40"
          stroke="var(--color-success)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M60 45 Q55 38 50 40 Q55 45 60 45Z"
          fill="var(--color-success)"
          opacity="0.7"
        />
        <path
          d="M60 40 Q65 33 70 36 Q64 40 60 40Z"
          fill="var(--color-success)"
          opacity="0.5"
        />
        {/* Ground line */}
        <path
          d="M30 65 Q60 62 90 65"
          stroke="var(--color-primary)"
          strokeWidth="1"
          opacity="0.2"
        />
      </svg>

      <Logo className="mb-3 h-7" />
      <p className="mb-6 text-center text-xs text-text-secondary">
        Your personal digital wellness companion
      </p>

      {/* Feature highlights */}
      <div className="mb-6 w-full space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Lock className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-text">Your data stays local</p>
            <p className="text-[10px] text-text-muted">
              Nothing ever leaves your browser
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
            <Clock className="h-4 w-4 text-secondary" />
          </div>
          <div>
            <p className="text-xs font-medium text-text">
              Gentle break reminders
            </p>
            <p className="text-[10px] text-text-muted">
              With micro-exercises for your body
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <Shield className="h-4 w-4 text-accent" />
          </div>
          <div>
            <p className="text-xs font-medium text-text">Focus when you need it</p>
            <p className="text-[10px] text-text-muted">
              Block distracting sites during deep work
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={handleStart}
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Start Tracking
      </button>
    </div>
  );
}

export default WelcomeView;
