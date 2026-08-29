import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo/Seo'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { GeneratedArt } from '@/components/visuals/GeneratedArt'
import { Button } from '@/components/ui/Button'
import { formatDate, formatFileSize } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { useToast } from '@/lib/toast-context'
import { getDownloadableItems, type DownloadCategory } from '@/lib/downloadable'
import { useContentStore } from '@/lib/content-store'
import { hrefFor } from '@/data'
import { Link } from 'react-router-dom'

const CATEGORIES: (DownloadCategory | 'All')[] = ['All', 'Software', 'Books', 'Audio', 'Design', 'CAD', 'Resources']

export default function Downloads() {
  useContentStore()
  const { push } = useToast()
  const [category, setCategory] = useState<DownloadCategory | 'All'>('All')
  const [query, setQuery] = useState('')

  const items = useMemo(() => {
    let list = getDownloadableItems()
    if (category !== 'All') list = list.filter((d) => d.category === category)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((d) => `${d.title} ${d.description}`.toLowerCase().includes(q))
    }
    return list
  }, [category, query])

  return (
    <>
      <Seo title="Downloads" description="Applications, installers, eBooks, PDFs, templates, audio and CAD files from Omni Fix Labs — one download center." path="/downloads" />
      <PageHeader eyebrow="Download Center" title="Downloads" subtitle="Every downloadable release from the Lab in one place — software, books, audio, design files and technical resources." />

      <div className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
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
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search downloads…"
            className="w-full rounded-full border border-border-strong bg-surface-2 px-4 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 sm:w-64"
            aria-label="Search downloads"
          />
        </div>

        <p className="pt-6 text-sm text-ink-faint">{items.length} download{items.length === 1 ? '' : 's'}</p>

        {items.length === 0 ? (
          <div className="pt-10"><EmptyState title="No downloads found" description="Try a different category or search term." /></div>
        ) : (
          <ul className="mt-6 flex flex-col gap-3">
            {items.map((d) => (
              <li key={d.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:p-5">
                <Link to={hrefFor(d.item)} className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border">
                  <GeneratedArt seed={d.item.slug} kind={d.item.kind} accent={d.item.accent} className="h-full w-full" />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-ink-faint">{d.category}</span>
                    {d.version && <span className="font-mono text-[11px] text-ink-faint">v{d.version}</span>}
                  </div>
                  <Link to={hrefFor(d.item)} className="mt-1 block truncate font-display text-base font-semibold text-ink hover:text-accent">{d.title}</Link>
                  <p className="mt-0.5 line-clamp-1 text-sm text-ink-muted">{d.description}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-ink-faint">{formatFileSize(d.fileSizeMB)} · {formatDate(d.date)}</p>
                </div>
                <Button
                  size="sm"
                  className="shrink-0"
                  onClick={() => {
                    triggerDownload(d.item, d.fileName, d.description)
                    push(`${d.title} — download started`, 'success')
                  }}
                >
                  Download
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
