import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getByKindIncludingDrafts, updateItem, useContentStore } from '@/lib/content-store'
import type { Software } from '@/types/content'
import { Modal } from '@/components/ui/Modal'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { StatusDot } from '@/components/ui/Badge'
import { useToast } from '@/lib/toast-context'
import { hrefFor } from '@/data'

export default function SoftwareManagement() {
  useContentStore()
  const { push } = useToast()
  const items = getByKindIncludingDrafts<Software>('software')
  const [editing, setEditing] = useState<Software | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Software Management</h1>
        <p className="mt-1 text-sm text-ink-muted">Manage every application in the catalogue. Use Release Management to publish new versions.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-1 text-sm text-ink-muted">{item.tagline}</p>
              </div>
              <StatusDot status={item.status_badge} />
            </div>
            <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-ink-faint">
              <span>v{item.releases[0]?.version}</span>
              <span>{item.platforms.join(', ')}</span>
              <span>{item.releases.length} release{item.releases.length === 1 ? '' : 's'}</span>
            </dl>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setEditing(item)} className="rounded-lg border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink">Edit Details</button>
              <Link to="/admin/releases" className="rounded-lg border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink">Manage Releases</Link>
              <Link to={hrefFor(item)} className="rounded-lg border border-border-strong px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink">View Live</Link>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal open title={`Edit — ${editing.title}`} onClose={() => setEditing(null)}>
          <EditSoftwareForm item={editing} onDone={() => { setEditing(null); push('Software details updated', 'success') }} />
        </Modal>
      )}
    </div>
  )
}

function EditSoftwareForm({ item, onDone }: { item: Software; onDone: () => void }) {
  const [tagline, setTagline] = useState(item.tagline)
  const [description, setDescription] = useState(item.description)
  const [category, setCategory] = useState(item.category)
  const [statusBadge, setStatusBadge] = useState(item.status_badge)

  function save(e: React.FormEvent) {
    e.preventDefault()
    updateItem(item.id, { tagline, description, category, status_badge: statusBadge } as Partial<Software>)
    onDone()
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <Input label="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      <Input label="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} />
      <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <Select label="Status" value={statusBadge} onChange={(e) => setStatusBadge(e.target.value as Software['status_badge'])}>
        <option value="Active">Active</option>
        <option value="Beta">Beta</option>
        <option value="Archived">Archived</option>
      </Select>
      <div className="mt-2 flex justify-end gap-3">
        <Button type="submit">Save Changes</Button>
      </div>
    </form>
  )
}
