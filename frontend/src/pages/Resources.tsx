import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { ResourceCard } from '@/components/cards/ResourceCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getByKind, useContentStore } from '@/lib/content-store'
import type { Resource } from '@/types/content'

const TYPES = ['All', 'Template', 'Document', 'Checklist', 'Tool', 'Reference'] as const

export default function Resources() {
  useContentStore()
  const [type, setType] = useState<(typeof TYPES)[number]>('All')
  const [query, setQuery] = useState('')
  const items = getByKind<Resource>('resource')
  const filtered = useMemo(() => {
    let list = type === 'All' ? items : items.filter((i) => i.type === type)
    if (query.trim()) list = list.filter((i) => `${i.title} ${i.description}`.toLowerCase().includes(query.toLowerCase()))
    return list
  }, [items, type, query])

  return (
    <>
      <Seo title="Resources" description="Useful downloadable files and materials from Omni Fix Labs." path="/resources" />
      <PageHeader eyebrow="Utility" title="Resources" subtitle="Useful digital files that don't naturally belong to Software, Studio, Audio or Library — templates, checklists, tools and reference files." />
      <div className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                aria-pressed={type === t}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${type === t ? 'border-accent bg-accent-soft text-accent' : 'border-border-strong text-ink-muted hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search resources…"
            className="w-full rounded-full border border-border-strong bg-surface-2 px-4 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 sm:w-56"
            aria-label="Search resources"
          />
        </div>
        {filtered.length === 0 ? (
          <div className="pt-10">
            {items.length === 0 ? (
              <EmptyState title="Coming soon" description="Templates, checklists and reference files are being added - check back soon." />
            ) : (
              <EmptyState title="No resources found" description="Try a different type or search term." />
            )}
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-3">
            {filtered.map((item) => <ResourceCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </>
  )
}
