import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { PortfolioCard } from '@/components/cards/PortfolioCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { getAllContent, useContentStore } from '@/lib/content-store'
import type { ContentKind } from '@/types/content'

const FILTERS: { label: string; kind: ContentKind | 'all' }[] = [
  { label: 'All', kind: 'all' },
  { label: 'Software', kind: 'software' },
  { label: 'Design', kind: 'design' },
  { label: 'AutoCAD', kind: 'cad' },
  { label: 'Audio', kind: 'audio' },
  { label: 'Publications', kind: 'publication' },
  { label: 'Technology', kind: 'technical' },
  { label: 'Engineering', kind: 'engineering' },
  { label: 'Resources', kind: 'resource' },
]

type SortKey = 'latest' | 'featured' | 'oldest'

export default function Explore() {
  useContentStore()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const activeKind = (params.get('kind') as ContentKind | 'all') ?? 'all'
  const featuredOnly = params.get('featured') === '1'
  const sort = (params.get('sort') as SortKey) ?? 'latest'

  const items = useMemo(() => {
    let all = getAllContent()
    if (activeKind !== 'all') all = all.filter((i) => i.kind === activeKind)
    if (featuredOnly) all = all.filter((i) => i.featured)
    if (query.trim()) {
      const q = query.toLowerCase()
      all = all.filter((i) => [i.title, i.description, ...i.tags].join(' ').toLowerCase().includes(q))
    }
    return [...all].sort((a, b) => {
      if (sort === 'featured') return Number(b.featured) - Number(a.featured) || +new Date(b.publishedAt) - +new Date(a.publishedAt)
      if (sort === 'oldest') return +new Date(a.publishedAt) - +new Date(b.publishedAt)
      return +new Date(b.publishedAt) - +new Date(a.publishedAt)
    })
  }, [activeKind, featuredOnly, query, sort])

  function setFilter(kind: ContentKind | 'all') {
    const next = new URLSearchParams(params)
    if (kind === 'all') next.delete('kind')
    else next.set('kind', kind)
    setParams(next, { replace: true })
  }

  return (
    <>
      <Seo title="Explore the Lab" description="Software, design, AutoCAD, audio, publications and technical work created by Omni Fix Labs." path="/explore" />
      <PageHeader eyebrow="Portfolio" title="Explore the Lab" subtitle="Software, design, AutoCAD, audio, publications and technical work created by Omni Fix Labs." />

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button
                key={f.label}
                onClick={() => setFilter(f.kind)}
                aria-pressed={activeKind === f.kind}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  activeKind === f.kind ? 'border-accent bg-accent-soft text-accent' : 'border-border-strong text-ink-muted hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label className="relative">
              <span className="sr-only">Search within Explore</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Filter by keyword…"
                className="w-44 rounded-full border border-border-strong bg-surface-2 px-4 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 sm:w-56"
              />
            </label>
            <select
              value={sort}
              onChange={(e) => setParams((p) => { const n = new URLSearchParams(p); n.set('sort', e.target.value); return n }, { replace: true })}
              className="rounded-full border border-border-strong bg-surface-2 px-3.5 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40"
              aria-label="Sort results"
            >
              <option value="latest">Latest</option>
              <option value="featured">Featured</option>
              <option value="oldest">Oldest</option>
            </select>
            <label className="flex items-center gap-2 text-sm text-ink-muted">
              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(e) => setParams((p) => { const n = new URLSearchParams(p); if (e.target.checked) n.set('featured', '1'); else n.delete('featured'); return n }, { replace: true })}
                className="h-4 w-4 rounded accent-[var(--color-accent)]"
              />
              Featured only
            </label>
          </div>
        </div>

        <p className="pt-6 text-sm text-ink-faint">{items.length} item{items.length === 1 ? '' : 's'}</p>

        {items.length === 0 ? (
          <div className="pt-10">
            <EmptyState title="Nothing matches yet" description="Try a different category or clear your filters." />
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <PortfolioCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </>
  )
}
