import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
      {eyebrow && <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>}
      <h1 className="max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 max-w-2xl text-base text-ink-muted sm:text-lg">{subtitle}</p>}
      {children}
    </div>
  )
}
