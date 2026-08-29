import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-surface transition-colors duration-200 ${className}`}>
      {children}
    </div>
  )
}

export function CardLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`group block rounded-2xl border border-border bg-surface transition-all duration-200 ease-lab hover:border-border-strong hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] focus-visible:-translate-y-0.5 ${className}`}
    >
      {children}
    </Link>
  )
}
