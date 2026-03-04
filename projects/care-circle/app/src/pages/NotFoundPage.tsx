import { Link } from 'react-router-dom'
import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo size="md" className="mb-8" />
      {/* Compass illustration */}
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6" aria-hidden="true">
        <circle cx="60" cy="60" r="50" stroke="#E7E5E4" strokeWidth="2" />
        <circle cx="60" cy="60" r="40" stroke="#D6D3D1" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M60 20L65 55L60 60L55 55L60 20Z" fill="#0D9488" opacity="0.8" />
        <path d="M60 100L55 65L60 60L65 65L60 100Z" fill="#E7E5E4" />
        <circle cx="60" cy="60" r="4" fill="#0D9488" />
        {/* Question mark */}
        <text x="60" y="65" textAnchor="middle" fontSize="16" fill="#78716C" fontWeight="bold">?</text>
      </svg>
      <h1 className="font-heading text-2xl font-bold text-stone-900">Page not found</h1>
      <p className="mt-2 text-stone-500">
        We couldn&apos;t find that page. Let&apos;s get you back to your care circle.
      </p>
      <Link to="/" className="mt-6">
        <Button>Go Home</Button>
      </Link>
    </div>
  )
}
