import type { CADDrawing } from '@/types/content'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { CardLink } from '../ui/Card'

export function CadPreviewCard({ item }: { item: CADDrawing }) {
  return (
    <CardLink to="/cad" className="overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
        <GeneratedArt seed={item.slug} kind="cad" accent={item.accent} className="h-full w-full transition-transform duration-500 ease-lab group-hover:scale-105" />
        <div className="absolute right-3 top-3 rounded-md border border-border bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur">
          {item.discipline}
        </div>
      </div>
      <div className="p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-lime">AutoCAD</span>
        <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
      </div>
    </CardLink>
  )
}
