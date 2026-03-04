import { useNavigate } from "react-router-dom";
import { MapPin, TrendingUp, Shield } from "lucide-react";
import { Logo } from "@/components/Logo";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Nav */}
      <nav className="px-6 py-4 flex items-center justify-between border-b border-border bg-surface">
        <Logo size={28} />
        <button
          onClick={() => navigate("/map")}
          className="text-sm font-medium text-accent hover:text-accent-hover transition-colors focus:outline-none"
        >
          Sign in
        </button>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="max-w-md">
          <HeroIllustration />

          <h1 className="font-heading font-bold text-3xl text-ink-primary mt-8 mb-4">
            Discover where you{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8846A, #4AABA2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              feel your best
            </span>
          </h1>
          <p className="text-base text-ink-secondary mb-8 leading-relaxed">
            Log your mood in 5 seconds, tagged to where you are. Over time, your
            personal map reveals where you feel most alive — and most stressed.
          </p>

          <button
            onClick={() => navigate("/map")}
            className="bg-accent text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-accent-hover transition-colors shadow-fab focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Start Mapping — It's Free
          </button>
          <p className="text-xs text-ink-tertiary mt-3">No account needed to start</p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-2xl w-full">
          <FeatureCard
            icon={<MapPin size={20} className="text-accent" aria-hidden="true" />}
            title="5-Second Logging"
            description="Tap your mood level, capture location automatically. Done in seconds."
          />
          <FeatureCard
            icon={<TrendingUp size={20} className="text-mood-good" aria-hidden="true" />}
            title="Pattern Discovery"
            description="See your mood geography — which places make you thrive or drain you."
          />
          <FeatureCard
            icon={<Shield size={20} className="text-mood-excellent" aria-hidden="true" />}
            title="Private by Default"
            description="Your location stays on your device. We never see where you've been."
          />
        </div>
      </main>

      <footer className="py-6 text-center border-t border-border">
        <p className="text-xs text-ink-tertiary">
          <a href="/privacy" className="hover:text-ink-secondary transition-colors">Privacy Policy</a>
        </p>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-surface rounded-xl border border-border p-4 text-left shadow-card">
      <div className="w-10 h-10 rounded-lg bg-bg flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-heading font-semibold text-sm text-ink-primary mb-1">{title}</h3>
      <p className="text-xs text-ink-secondary leading-relaxed">{description}</p>
    </div>
  );
}

function HeroIllustration() {
  return (
    <svg
      width="200"
      height="160"
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
      aria-hidden="true"
    >
      {/* Map background */}
      <rect x="10" y="10" width="180" height="140" rx="16" fill="#F7F7F5" stroke="#E8E6E1" strokeWidth="1.5" />
      {/* Roads */}
      <line x1="10" y1="80" x2="190" y2="80" stroke="#E8E6E1" strokeWidth="2" strokeDasharray="8 5" />
      <line x1="100" y1="10" x2="100" y2="150" stroke="#E8E6E1" strokeWidth="2" strokeDasharray="8 5" />
      <line x1="10" y1="120" x2="190" y2="120" stroke="#E8E6E1" strokeWidth="1.5" strokeDasharray="6 4" />
      {/* Mood pins */}
      <g>
        <path d="M60 55C60 48.373 65.373 43 72 43C78.627 43 84 48.373 84 55C84 64 72 76 72 76C72 76 60 64 60 55Z" fill="#7DC5A8" />
        <circle cx="72" cy="55" r="5.5" fill="white" opacity="0.9" />
      </g>
      <g>
        <path d="M115 90C115 83.373 120.373 78 127 78C133.627 78 139 83.373 139 90C139 99 127 111 127 111C127 111 115 99 115 90Z" fill="#E8B56A" />
        <circle cx="127" cy="90" r="5.5" fill="white" opacity="0.9" />
      </g>
      <g>
        <path d="M30 100C30 95.029 34.029 91 39 91C43.971 91 48 95.029 48 100C48 106.5 39 115 39 115C39 115 30 106.5 30 100Z" fill="#4AABA2" />
        <circle cx="39" cy="100" r="4.5" fill="white" opacity="0.9" />
      </g>
      <g>
        <path d="M148 38C148 34.134 151.134 31 155 31C158.866 31 162 34.134 162 38C162 43 155 51 155 51C155 51 148 43 148 38Z" fill="#E8846A" />
        <circle cx="155" cy="38" r="4" fill="white" opacity="0.9" />
      </g>
      {/* Connection lines (subtle) */}
      <path d="M72 76L127 111" stroke="#E8E6E1" strokeWidth="1" strokeDasharray="4 3" />
      <path d="M39 115L127 111" stroke="#E8E6E1" strokeWidth="1" strokeDasharray="4 3" />
    </svg>
  );
}
