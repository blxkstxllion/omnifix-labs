import { Link } from 'react-router-dom'
import { getAllContentIncludingDrafts, getDownloadEvents, useContentStore } from '@/lib/content-store'
import { KIND_META, hrefFor } from '@/data'
import { formatDate, timeAgo } from '@/lib/format'
import type { ContentKind } from '@/types/content'

const KINDS: ContentKind[] = ['software', 'design', 'cad', 'audio', 'publication', 'resource', 'technical', 'engineering']

export default function AdminDashboard() {
  const all = useContentStore()
  const allIncl = getAllContentIncludingDrafts()
  const downloads = getDownloadEvents()

  const counts = KINDS.map((k) => ({ kind: k, count: allIncl.filter((i) => i.kind === k).length }))
  const recentContent = [...allIncl].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 6)
  const recentDownloads = [...downloads].reverse().slice(0, 6)
  const downloadCounts = new Map<string, number>()
  downloads.forEach((d) => downloadCounts.set(d.itemId, (downloadCounts.get(d.itemId) ?? 0) + 1))
  const mostDownloaded = [...downloadCounts.entries()]
    .map(([itemId, count]) => ({ item: all.find((i) => i.id === itemId), count }))
    .filter((d) => d.item)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-muted">A quick overview of everything in the Lab.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
        {counts.map((c) => (
          <Link key={c.kind} to="/admin/content" className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">{KIND_META[c.kind].plural}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink">{c.count}</p>
          </Link>
        ))}
        <div className="rounded-xl border border-accent/30 bg-accent-soft p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-accent">Total Downloads</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink">{downloads.length}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Recent Content</h2>
          <ul className="mt-4 flex flex-col divide-y divide-border">
            {recentContent.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <Link to={hrefFor(item)} className="min-w-0 truncate text-ink hover:text-accent">{item.title}</Link>
                <span className="shrink-0 text-xs text-ink-faint">{timeAgo(item.updatedAt)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Recent Downloads</h2>
          {recentDownloads.length === 0 ? (
            <p className="mt-4 text-sm text-ink-faint">No downloads recorded yet.</p>
          ) : (
            <ul className="mt-4 flex flex-col divide-y divide-border">
              {recentDownloads.map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="min-w-0 truncate text-ink">{d.itemTitle}</span>
                  <span className="shrink-0 text-xs text-ink-faint">{formatDate(d.timestamp.slice(0, 10))}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Most Downloaded</h2>
          {mostDownloaded.length === 0 ? (
            <p className="mt-4 text-sm text-ink-faint">No downloads recorded yet.</p>
          ) : (
            <ul className="mt-4 flex flex-col divide-y divide-border">
              {mostDownloaded.map((d) => (
                <li key={d.item!.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <Link to={hrefFor(d.item!)} className="min-w-0 truncate text-ink hover:text-accent">{d.item!.title}</Link>
                  <span className="shrink-0 font-mono text-xs text-accent">{d.count} download{d.count === 1 ? '' : 's'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
