import type { CADDrawing } from '@/types/content'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { formatDate } from '@/lib/format'

export function CadCard({ item, onView }: { item: CADDrawing; onView: (item: CADDrawing) => void }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:border-border-strong">
      <button onClick={() => onView(item)} className="block w-full text-left">
        <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
          <GeneratedArt seed={item.slug} kind="cad" accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
          <div className="absolute right-3 top-3 rounded-md border border-border bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur">
            {item.discipline}
          </div>
        </div>
      </button>
      <div className="p-4">
        <button onClick={() => onView(item)} className="text-left">
          <h3 className="font-display text-base font-semibold text-ink hover:text-accent">{item.title}</h3>
        </button>
        <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{item.description}</p>
        <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-ink-faint">
          <span>{item.software.join(', ')}</span>
          <span>{formatDate(item.publishedAt)}</span>
        </div>
      </div>
    </div>
  )
}
