import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { PublicationCard } from '@/components/cards/PublicationCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { Publication } from '@/types/content'

const CATEGORIES = ['All', 'eBooks', 'Guides', 'Tutorials', 'Technical', 'Business', 'Creative', 'Educational'] as const

export default function Library() {
  useContentStore()
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const items = getByKind<Publication>('publication')
  const filtered = useMemo(() => (category === 'All' ? items : items.filter((i) => i.category === category)), [items, category])

  return (
    <>
      <Seo title="Library" description="eBooks, guides and digital publications from the Lab." path="/library" />
      <PageHeader eyebrow="Reading" title="Library" subtitle="eBooks, guides and digital publications from the Lab." />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-wrap gap-2 border-b border-border pb-6" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${category === c ? 'border-accent bg-accent-soft text-accent' : 'border-border-strong text-ink-muted hover:text-ink'}`}
            >
              {c}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="pt-10">
            {items.length === 0 ? (
              <EmptyState title="Coming soon" description="Publications are being added to the Library - check back soon." />
            ) : (
              <EmptyState title="No publications in this category yet" description="Try a different category." />
            )}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => <PublicationCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </>
  )
}
