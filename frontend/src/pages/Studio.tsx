import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { DesignCard } from '@/components/cards/DesignCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { Design } from '@/types/content'

const CATEGORIES = ['All', 'Photoshop', 'Graphic Design', 'Posters', 'Flyers', 'Branding', 'Album Artwork', 'Photo Manipulation', 'UI Design']

export default function Studio() {
  useContentStore()
  const [category, setCategory] = useState('All')
  const items = getByKind<Design>('design')
  const filtered = useMemo(() => (category === 'All' ? items : items.filter((i) => i.category === category)), [items, category])

  return (
    <>
      <Seo title="Studio" description="Visual work created by Omni Fix Labs." path="/studio" />
      <PageHeader eyebrow="Design" title="Studio" subtitle="Visual work created by Omni Fix Labs." />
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
              <EmptyState title="Coming soon" description="Design work is being added to the Studio - check back soon." />
            ) : (
              <EmptyState title="Nothing in this category yet" description="Try a different category." />
            )}
          </div>
        ) : (
          <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
            {filtered.map((item, i) => <DesignCard key={item.id} item={item} tall={i % 3 === 1} />)}
          </div>
        )}
      </div>
    </>
  )
}
