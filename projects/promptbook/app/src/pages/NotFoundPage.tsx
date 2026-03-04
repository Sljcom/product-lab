import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-pb-bg flex flex-col items-center justify-center px-4 text-center">
      <svg
        width="200"
        height="160"
        viewBox="0 0 200 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-8"
        aria-hidden="true"
      >
        <rect x="40" y="30" width="120" height="90" rx="12" fill="#1C1A22" stroke="#2D2B36" strokeWidth="2" />
        <rect x="40" y="30" width="120" height="36" rx="12" fill="#2D2B36" />
        <rect x="40" y="54" width="120" height="12" fill="#2D2B36" />
        <text x="100" y="58" textAnchor="middle" fontFamily="system-ui" fontSize="22" fontWeight="bold" fill="#8B5CF6">404</text>
        <path d="M56 90 L144 90" stroke="#2D2B36" strokeWidth="2" strokeLinecap="round" />
        <path d="M56 102 L120 102" stroke="#2D2B36" strokeWidth="2" strokeLinecap="round" />
        <rect x="132" y="84" width="24" height="18" rx="6" fill="#8B5CF6" opacity="0.3" />
        <ellipse cx="100" cy="138" rx="45" ry="8" fill="#8B5CF6" opacity="0.08" />
      </svg>
      <h1 className="font-heading text-3xl font-bold text-pb-heading mb-2">
        This prompt doesn&apos;t exist
      </h1>
      <p className="text-pb-muted mb-8">Or maybe it does, just in another dimension.</p>
      <Link
        to="/app"
        className="text-pb-violet-light hover:text-pb-violet transition-colors text-sm"
      >
        Back to my library
      </Link>
    </div>
  );
}
