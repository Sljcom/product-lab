import { Link } from 'react-router-dom'
import { SpilledInk } from '@/illustrations/SpilledInk'
import { Button } from '@/components/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <SpilledInk className="mb-6 w-48" />
      <h1 className="mb-2 font-editor text-2xl font-bold text-charcoal">
        This page got lost in the draft
      </h1>
      <p className="mb-8 text-slate-500">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link to="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  )
}
