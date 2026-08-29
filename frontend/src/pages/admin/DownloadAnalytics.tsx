import { getAllContentIncludingDrafts, getDownloadEvents } from '@/lib/content-store'
import { formatDate } from '@/lib/format'

export default function DownloadAnalytics() {
  const downloads = getDownloadEvents()
  const items = getAllContentIncludingDrafts()

  const byCategory = new Map<string, number>()
  downloads.forEach((d) => byCategory.set(d.itemKind, (byCategory.get(d.itemKind) ?? 0) + 1))

  const byItem = new Map<string, number>()
  downloads.forEach((d) => byItem.set(d.itemId, (byItem.get(d.itemId) ?? 0) + 1))
  const topItems = [...byItem.entries()]
    .map(([id, count]) => ({ item: items.find((i) => i.id === id), count }))
    .filter((x) => x.item)
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Download Analytics</h1>
        <p className="mt-1 text-sm text-ink-muted">Anonymous, aggregated download events — no personal information is collected (spec §36).</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-accent/30 bg-accent-soft p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-accent">Total Downloads</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink">{downloads.length}</p>
        </div>
        {[...byCategory.entries()].map(([kind, count]) => (
          <div key={kind} className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-faint capitalize">{kind}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink">{count}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Most Downloaded</h2>
        {topItems.length === 0 ? (
          <p className="mt-4 text-sm text-ink-faint">No downloads recorded yet — try downloading something from the public site.</p>
        ) : (
          <ol className="mt-4 flex flex-col divide-y divide-border">
            {topItems.map((t, i) => (
              <li key={t.item!.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="flex items-center gap-3 min-w-0"><span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span><span className="truncate text-ink">{t.item!.title}</span></span>
                <span className="shrink-0 font-mono text-xs text-accent">{t.count}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">All Events</h2>
        <div className="mt-4 max-h-96 overflow-y-auto">
          {downloads.length === 0 ? (
            <p className="text-sm text-ink-faint">No events yet.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border">
              {[...downloads].reverse().map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-3 py-2 text-xs">
                  <span className="truncate text-ink-muted">{d.itemTitle}</span>
                  <span className="shrink-0 text-ink-faint">{formatDate(d.timestamp.slice(0, 10))}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
