import type { CaseStudy } from '@/types/content'
import { CardLink } from '../ui/Card'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { KIND_META } from '@/data'

export function CaseStudyPreviewCard({ item }: { item: CaseStudy }) {
  return (
    <CardLink to={`${KIND_META[item.kind].route}#${item.slug}`} className="overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
        <GeneratedArt seed={item.slug} kind={item.kind} accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
      </div>
      <div className="p-4">
        <span className="text-xs font-medium uppercase tracking-wide" style={{ color: `var(--color-${item.accent})` }}>{item.category}</span>
        <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{item.description}</p>
      </div>
    </CardLink>
  )
}
