import type { Publication } from '@/types/content'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { CardLink } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { hrefFor } from '@/data'

export function PublicationCard({ item }: { item: Publication }) {
  return (
    <CardLink to={hrefFor(item)} className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[3/4] overflow-hidden border-b border-border">
        <GeneratedArt seed={item.slug} kind="publication" accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
        {item.free && (
          <div className="absolute left-3 top-3">
            <Badge accent="lime">Free Download</Badge>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-blue">{item.category}</span>
        <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
        <p className="mt-1 text-xs text-ink-faint">by {item.author}</p>
        <p className="mt-auto pt-3 font-mono text-[11px] text-ink-faint">{item.format} · {item.pages} pages</p>
      </div>
    </CardLink>
  )
}
