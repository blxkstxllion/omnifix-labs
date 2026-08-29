import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { AudioCard } from '@/components/cards/AudioCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { Audio } from '@/types/content'

const GENRES = ['All', 'Hip-Hop', 'Drill', 'Afrobeats', 'Trap', 'R&B'] as const

export default function AudioIndex() {
  useContentStore()
  const [genre, setGenre] = useState<(typeof GENRES)[number]>('All')
  const items = getByKind<Audio>('audio')
  const filtered = useMemo(() => (genre === 'All' ? items : items.filter((i) => i.genre === genre)), [items, genre])

  return (
    <>
      <Seo title="Audio" description="Beats, instrumentals and music from the Lab." path="/audio" />
      <PageHeader eyebrow="Sound" title="Audio" subtitle="Beats, instrumentals and music from the Lab." />
      <div className="mx-auto max-w-4xl px-5 pb-28 sm:px-8">
        <div className="flex flex-wrap gap-2 border-b border-border pb-6" role="group" aria-label="Filter by genre">
          {GENRES.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              aria-pressed={genre === g}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${genre === g ? 'border-accent bg-accent-soft text-accent' : 'border-border-strong text-ink-muted hover:text-ink'}`}
            >
              {g}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="pt-10">
            {items.length === 0 ? (
              <EmptyState title="Coming soon" description="Tracks are being added to the Lab - check back soon." />
            ) : (
              <EmptyState title="No tracks in this genre yet" description="Try a different genre." />
            )}
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-3">
            {filtered.map((item) => <AudioCard key={item.id} item={item} queue={filtered} />)}
          </div>
        )}
      </div>
    </>
  )
}
