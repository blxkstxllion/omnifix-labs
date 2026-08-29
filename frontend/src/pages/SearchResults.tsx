import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { PortfolioCard } from '@/components/cards/PortfolioCard'
import { EmptyState } from '@/components/layout/EmptyState'
import { searchContent, useContentStore } from '@/lib/content-store'
import { KIND_META } from '@/data'
import type { ContentKind } from '@/types/content'

export default function SearchResults() {
  useContentStore()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [draft, setDraft] = useState(q)
  const results = useMemo(() => searchContent(q), [q])

  const grouped = useMemo(() => {
    const map = new Map<ContentKind, typeof results>()
    for (const item of results) {
      if (!map.has(item.kind)) map.set(item.kind, [])
      map.get(item.kind)!.push(item)
    }
    return map
  }, [results])

  return (
    <>
      <Seo title={q ? `Search: ${q}` : 'Search'} description="Search across software, designs, CAD drawings, audio, publications and resources." path="/search" />
      <PageHeader eyebrow="Search" title={q ? `Results for "${q}"` : 'Search the Lab'} />

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <form
          onSubmit={(e) => { e.preventDefault(); setParams(draft ? { q: draft } : {}) }}
          className="mb-8 flex max-w-lg gap-2"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            type="search"
            placeholder="Search software, projects, designs, CAD, audio, publications…"
            className="w-full rounded-full border border-border-strong bg-surface-2 px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40"
            aria-label="Search query"
          />
          <button type="submit" className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink">Search</button>
        </form>

        {!q ? (
          <EmptyState title="Search the whole Lab" description="Try “LIMS”, “drill”, “AutoCAD” or a tag like “branding”." />
        ) : results.length === 0 ? (
          <EmptyState title={`No results for "${q}"`} description="Try a different keyword, or browse by category from the navigation." />
        ) : (
          <div className="flex flex-col gap-14">
            <p className="text-sm text-ink-faint">{results.length} result{results.length === 1 ? '' : 's'} across {grouped.size} categor{grouped.size === 1 ? 'y' : 'ies'}</p>
            {Array.from(grouped.entries()).map(([kind, items]) => (
              <section key={kind}>
                <h2 className="font-display text-lg font-semibold text-ink">{KIND_META[kind].plural} <span className="text-ink-faint">({items.length})</span></h2>
                <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => <PortfolioCard key={item.id} item={item} />)}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
