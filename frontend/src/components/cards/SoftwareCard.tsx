import type { Software } from '@/types/content'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { CardLink } from '../ui/Card'
import { StatusDot } from '../ui/Badge'
import { hrefFor } from '@/data'

export function SoftwareCard({ item }: { item: Software }) {
  return (
    <CardLink to={hrefFor(item)} className="overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <GeneratedArt seed={item.slug} kind="software" accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
        <div className="absolute left-3 top-3 rounded-md bg-bg/80 px-2 py-1 font-mono text-[11px] text-ink-muted backdrop-blur">
          v{item.releases[0]?.version}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-cyan">{item.category}</span>
          <StatusDot status={item.status_badge} />
        </div>
        <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">{item.tagline}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-ink-faint">
          <span>{item.platforms.join(' · ')}</span>
          <span className="font-medium text-accent">View app →</span>
        </div>
      </div>
    </CardLink>
  )
}
