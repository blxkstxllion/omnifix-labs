import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { CadCard } from '@/components/cards/CadCard'
import { CadLightbox } from '@/components/cad/CadLightbox'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { CADDrawing } from '@/types/content'

const DISCIPLINES = ['All', 'Architectural', 'Mechanical', 'Electrical', 'Civil', 'Industrial'] as const

export default function Cad() {
  useContentStore()
  const [discipline, setDiscipline] = useState<(typeof DISCIPLINES)[number]>('All')
  const [active, setActive] = useState<CADDrawing | null>(null)
  const items = getByKind<CADDrawing>('cad')
  const filtered = useMemo(() => (discipline === 'All' ? items : items.filter((i) => i.discipline === discipline)), [items, discipline])

  return (
    <>
      <Seo title="CAD Drawings" description="Technical drafting and engineering drawings created by Omni Fix Labs." path="/cad" />
      <PageHeader eyebrow="Technical Drafting" title="CAD Drawings" subtitle="Technical drafting and engineering drawings created by Omni Fix Labs." />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap gap-2 border-b border-border pb-6" role="group" aria-label="Filter by discipline">
          {DISCIPLINES.map((d) => (
            <button
              key={d}
              onClick={() => setDiscipline(d)}
              aria-pressed={discipline === d}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${discipline === d ? 'border-accent bg-accent-soft text-accent' : 'border-border-strong text-ink-muted hover:text-ink'}`}
            >
              {d}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="pt-10">
            {items.length === 0 ? (
              <EmptyState title="Coming soon" description="CAD drawings are being added to the Lab - check back soon." />
            ) : (
              <EmptyState title="No drawings in this discipline yet" description="Try a different discipline." />
            )}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => <CadCard key={item.id} item={item} onView={setActive} />)}
          </div>
        )}
      </div>
      <CadLightbox item={active} onClose={() => setActive(null)} />
    </>
  )
}
