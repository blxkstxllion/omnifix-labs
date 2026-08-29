import type { ReactNode } from 'react'
import type { AccentColor } from '@/types/content'

export function Badge({ children, accent = 'accent', className = '' }: { children: ReactNode; accent?: AccentColor; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide ${className}`}
      style={{ borderColor: `var(--color-${accent})`, color: `var(--color-${accent})`, backgroundColor: `color-mix(in oklab, var(--color-${accent}) 12%, transparent)` }}
    >
      {children}
    </span>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-surface-2 px-2 py-1 text-xs text-ink-muted">
      {children}
    </span>
  )
}

export function StatusDot({ status }: { status: 'Active' | 'Beta' | 'Archived' }) {
  const color = status === 'Active' ? 'bg-success' : status === 'Beta' ? 'bg-warning' : 'bg-ink-faint'
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${color}`} aria-hidden="true" />
      {status}
    </span>
  )
}
