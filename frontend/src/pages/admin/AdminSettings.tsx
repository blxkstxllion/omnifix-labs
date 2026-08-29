import { useMemo, useState } from 'react'
import { getAllContentIncludingDrafts, resetToSeed, useContentStore } from '@/lib/content-store'
import { KIND_META } from '@/data'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/lib/toast-context'
import type { ContentKind } from '@/types/content'

export default function AdminSettings() {
  useContentStore()
  const { push } = useToast()
  const items = getAllContentIncludingDrafts()
  const [confirmReset, setConfirmReset] = useState(false)

  const tagCounts = useMemo(() => {
    const map = new Map<string, number>()
    items.forEach((i) => i.tags.forEach((t) => map.set(t, (map.get(t) ?? 0) + 1)))
    return [...map.entries()].sort((a, b) => b[1] - a[1])
  }, [items])

  const categoriesByKind = useMemo(() => {
    const map = new Map<ContentKind, Set<string>>()
    items.forEach((i) => {
      const cat = 'category' in i ? i.category : 'discipline' in i ? i.discipline : 'type' in i ? i.type : 'genre' in i ? i.genre : undefined
      if (!cat) return
      if (!map.has(i.kind)) map.set(i.kind, new Set())
      map.get(i.kind)!.add(cat as string)
    })
    return map
  }, [items])

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Settings</h1>
        <p className="mt-1 text-sm text-ink-muted">Site-wide configuration. Kept intentionally simple.</p>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Brand</h2>
        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between"><dt className="text-ink-muted">Site name</dt><dd className="text-ink">Omni Fix Labs</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">Byline</dt><dd className="text-ink">by Kwesi Agyapong</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">Tagline</dt><dd className="text-ink">Build. Create. Fix. Share.</dd></div>
        </dl>
        <p className="mt-3 text-xs text-ink-faint">Brand identity is fixed by design (spec §H) and isn't editable from the admin area.</p>
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Categories</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[...categoriesByKind.entries()].map(([kind, cats]) => (
            <div key={kind}>
              <p className="text-xs font-medium text-ink-muted">{KIND_META[kind].plural}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {[...cats].map((c) => <span key={c} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-ink-muted">{c}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Tags ({tagCounts.length})</h2>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tagCounts.map(([tag, count]) => (
            <span key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs text-ink-muted">{tag} <span className="text-ink-faint">· {count}</span></span>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-error/30 bg-error/5 p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-error">Danger Zone</h2>
        <p className="mt-2 text-sm text-ink-muted">Reset all content and download data back to the original sample dataset. This affects only this browser's local preview data.</p>
        <Button variant="danger" className="mt-4" onClick={() => setConfirmReset(true)}>Reset Demo Data</Button>
      </section>

      {confirmReset && (
        <Modal open title="Reset demo data" onClose={() => setConfirmReset(false)}>
          <p className="text-sm text-ink-muted">This discards every admin edit made in this browser and restores the original sample content. This can't be undone.</p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => { resetToSeed(); push('Demo data reset', 'info'); setConfirmReset(false) }}>Reset</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
