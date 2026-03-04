import { type ReactNode } from 'react'
import { NavBar } from './NavBar'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-dvh flex flex-col lg:flex-row">
      <NavBar />
      {/* Main content — offset for sidebar on desktop, pad bottom for mobile nav */}
      <main className="flex-1 lg:ml-56 pb-20 lg:pb-0 min-h-dvh">
        {children}
      </main>
    </div>
  )
}
