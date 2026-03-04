import { Link } from 'react-router-dom'
import { NotFoundIllustration } from '@/components/illustrations/NotFound'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center gap-8 text-center px-6" style={{ backgroundColor: '#1A1B2E' }}>
      <NotFoundIllustration />
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-serif text-cream">Page not found</h1>
        <p className="text-sm text-pewter max-w-xs mx-auto">
          The page you're looking for doesn't exist. Maybe it was moved, or you mistyped the URL.
        </p>
      </div>
      <Link to="/">
        <Button variant="primary">Go home</Button>
      </Link>
    </div>
  )
}
