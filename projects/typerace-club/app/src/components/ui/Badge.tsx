import clsx from 'clsx'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: string
  className?: string
}

export function Badge({ children, color, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium font-heading',
        className
      )}
      style={color ? { background: `${color}20`, color, border: `1px solid ${color}40` } : {
        background: 'var(--color-mist)',
        color: 'var(--color-fog)',
      }}
    >
      {children}
    </span>
  )
}

const CATEGORY_COLORS: Record<string, string> = {
  literature: '#6EE7B7',
  code: '#60A5FA',
  philosophy: '#C084FC',
  film: '#FBBF24',
  science: '#34D399',
  poetry: '#F472B6',
  default: '#94A3B8',
}

export function CategoryBadge({ category }: { category: string }) {
  const color = CATEGORY_COLORS[category.toLowerCase()] ?? CATEGORY_COLORS.default
  return <Badge color={color}>{category}</Badge>
}

export function RankBadge({ rank }: { rank: number }) {
  const colors: Record<number, string> = { 1: '#F5C842', 2: '#94A3B8', 3: '#CD7F32' }
  const color = colors[rank] ?? 'var(--color-fog)'
  return (
    <span className="font-heading font-bold tabular-nums" style={{ color }}>
      {rank}
    </span>
  )
}

export function ProBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-[#F5C842]/20 px-2 py-0.5 text-[10px] font-bold text-[#F5C842] font-heading">
      PRO
    </span>
  )
}
