import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ErrorKeyboard } from '@/components/illustrations/ErrorKeyboard'

export function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[70vh] flex-col items-center justify-center text-center"
    >
      <ErrorKeyboard />
      <h1 className="mt-8 font-heading text-4xl font-bold text-[var(--color-cloud)]">404</h1>
      <p className="mt-2 text-lg text-[var(--color-fog)]">Race not found</p>
      <p className="mt-1 text-sm text-[var(--color-mist)]">The page you&apos;re looking for doesn&apos;t exist.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/">
          <Button>Back to home</Button>
        </Link>
        <Link to="/race/daily">
          <Button variant="secondary">Today&apos;s race</Button>
        </Link>
      </div>
    </motion.div>
  )
}
