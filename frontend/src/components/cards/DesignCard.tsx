import type { Design } from '@/types/content'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { CardLink } from '../ui/Card'
import { hrefFor } from '@/data'

export function DesignCard({ item, tall = false }: { item: Design; tall?: boolean }) {
  return (
    <CardLink to={hrefFor(item)} className="overflow-hidden">
      <div className={`relative overflow-hidden border-b border-border ${tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <GeneratedArt seed={item.slug} kind="design" accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute bottom-3 left-4 right-4 translate-y-1 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-xs text-ink-muted">{item.imageCount} images</span>
        </div>
      </div>
      <div className="p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-magenta">{item.category}</span>
        <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
      </div>
    </CardLink>
  )
}
