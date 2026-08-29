import { useMemo, useState } from 'react'
import { getAllContentIncludingDrafts, updateItem, deleteItem, setPublished, toggleFeatured, addItem, useContentStore } from '@/lib/content-store'
import { createDefaultItem } from '@/lib/content-factory'
import { KIND_META, hrefFor } from '@/data'
import type { AnyContent, ContentKind } from '@/types/content'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { formatDate } from '@/lib/format'
import { useToast } from '@/lib/toast-context'
import { Link } from 'react-router-dom'

const KINDS: ContentKind[] = ['software', 'design', 'cad', 'audio', 'publication', 'resource', 'technical', 'engineering']

export default function ContentManagement() {
  const storeSnapshot = useContentStore()
  const { push } = useToast()
  const [kindFilter, setKindFilter] = useState<ContentKind | 'all'>('all')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<AnyContent | null>(null)
  const [creating, setCreating] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<AnyContent | null>(null)

  const items = useMemo(() => {
    let list = getAllContentIncludingDrafts()
    if (kindFilter !== 'all') list = list.filter((i) => i.kind === kindFilter)
    if (query.trim()) list = list.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()))
    return [...list].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kindFilter, query, storeSnapshot])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Content Management</h1>
          <p className="mt-1 text-sm text-ink-muted">Create, edit, publish and delete every content record in the Lab.</p>
        </div>
        <Button onClick={() => setCreating(true)}>+ New Content</Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select value={kindFilter} onChange={(e) => setKindFilter(e.target.value as ContentKind | 'all')} className="rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-ink">
          <option value="all">All types</option>
          {KINDS.map((k) => <option key={k} value={k}>{KIND_META[k].plural}</option>)}
        </select>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title…" className="rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-ink-faint" />
        <span className="text-xs text-ink-faint">{items.length} item{items.length === 1 ? '' : 's'}</span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-surface-2 text-xs uppercase tracking-wide text-ink-faint">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Featured</th>
              <th className="px-4 py-3 font-medium">Updated</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="bg-surface">
                <td className="px-4 py-3">
                  <Link to={hrefFor(item)} className="font-medium text-ink hover:text-accent">{item.title}</Link>
                </td>
                <td className="px-4 py-3 text-ink-muted">{KIND_META[item.kind].label}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => { setPublished(item.id, item.status !== 'published'); push(`${item.title} ${item.status === 'published' ? 'unpublished' : 'published'}`, 'success') }}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${item.status === 'published' ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'}`}
                  >
                    {item.status === 'published' ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleFeatured(item.id)} aria-label="Toggle featured" className={item.featured ? 'text-accent' : 'text-ink-faint'}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={item.featured ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5"><path d="m12 3 2.7 6 6.6.5-5 4.4 1.5 6.4L12 17l-5.8 3.3L7.7 14l-5-4.4 6.6-.5Z" /></svg>
                  </button>
                </td>
                <td className="px-4 py-3 text-ink-faint">{formatDate(item.updatedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditing(item)} className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:bg-surface-2 hover:text-ink">Edit</button>
                    <button onClick={() => setConfirmDelete(item)} className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-error hover:bg-error/10">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && <p className="p-8 text-center text-sm text-ink-faint">No content matches this filter.</p>}
      </div>

      {editing && <EditModal item={editing} onClose={() => setEditing(null)} />}
      {creating && <CreateModal onClose={() => setCreating(false)} />}
      {confirmDelete && (
        <Modal open title="Delete content" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm text-ink-muted">Delete <strong className="text-ink">{confirmDelete.title}</strong>? This can't be undone.</p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setConfirmDelete(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => { deleteItem(confirmDelete.id); push(`${confirmDelete.title} deleted`, 'info'); setConfirmDelete(null) }}>Delete</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

function EditModal({ item, onClose }: { item: AnyContent; onClose: () => void }) {
  const { push } = useToast()
  const [title, setTitle] = useState(item.title)
  const [description, setDescription] = useState(item.description)
  const [tags, setTags] = useState(item.tags.join(', '))
  const [status, setStatus] = useState(item.status)

  function save(e: React.FormEvent) {
    e.preventDefault()
    updateItem(item.id, { title, description, tags: tags.split(',').map((t) => t.trim()).filter(Boolean), status })
    push('Changes saved', 'success')
    onClose()
  }

  return (
    <Modal open title={`Edit — ${KIND_META[item.kind].label}`} onClose={onClose}>
      <form onSubmit={save} className="flex flex-col gap-4">
        <Input label="Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <Textarea label="Description" required value={description} onChange={(e) => setDescription(e.target.value)} />
        <Input label="Tags" hint="Comma-separated" value={tags} onChange={(e) => setTags(e.target.value)} />
        <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </Select>
        <div className="mt-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Modal>
  )
}

function CreateModal({ onClose }: { onClose: () => void }) {
  const { push } = useToast()
  const [kind, setKind] = useState<ContentKind>('software')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')

  function save(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    const item = createDefaultItem(kind, { title, description, tags: tags.split(',').map((t) => t.trim()).filter(Boolean) })
    addItem(item)
    push(`${item.title} created as a draft`, 'success')
    onClose()
  }

  return (
    <Modal open title="New Content" onClose={onClose}>
      <form onSubmit={save} className="flex flex-col gap-4">
        <Select label="Type" required value={kind} onChange={(e) => setKind(e.target.value as ContentKind)}>
          {KINDS.map((k) => <option key={k} value={k}>{KIND_META[k].plural}</option>)}
        </Select>
        <Input label="Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <Textarea label="Description" required value={description} onChange={(e) => setDescription(e.target.value)} />
        <Input label="Tags" hint="Comma-separated" value={tags} onChange={(e) => setTags(e.target.value)} />
        <p className="text-xs text-ink-faint">Created as a draft with sensible defaults — refine kind-specific fields (releases, requirements, etc.) after creating.</p>
        <div className="mt-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Draft</Button>
        </div>
      </form>
    </Modal>
  )
}
