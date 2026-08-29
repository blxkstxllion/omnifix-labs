import { useRef, useState } from 'react'
import { getAllContentIncludingDrafts, useContentStore } from '@/lib/content-store'
import { getMediaAssets, addMediaAssets, removeMediaAsset } from '@/lib/media-store'
import { Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/lib/toast-context'

export default function MediaManagement() {
  useContentStore()
  const { push } = useToast()
  const items = getAllContentIncludingDrafts()
  const [contentId, setContentId] = useState(items[0]?.id ?? '')
  const [assets, setAssets] = useState(getMediaAssets())
  const inputRef = useRef<HTMLInputElement>(null)

  function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0 || !contentId) return
    addMediaAssets(files, contentId)
    setAssets(getMediaAssets())
    push(`${files.length} file${files.length === 1 ? '' : 's'} attached`, 'success')
    if (inputRef.current) inputRef.current.value = ''
  }

  function remove(id: string) {
    removeMediaAsset(id)
    setAssets(getMediaAssets())
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Media Management</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Attach screenshots, CAD renders and other media to content records. In production these files upload to
          object storage (spec §34) — this preview stores file metadata only.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-end">
        <Select label="Attach to" value={contentId} onChange={(e) => setContentId(e.target.value)} className="max-w-sm">
          {items.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
        </Select>
        <label>
          <input ref={inputRef} type="file" multiple onChange={onUpload} className="hidden" accept="image/*,.pdf,.dwg,.dxf" />
          <Button type="button" variant="secondary" onClick={() => inputRef.current?.click()}>Choose Files…</Button>
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-surface-2 text-xs uppercase tracking-wide text-ink-faint">
            <tr><th className="px-4 py-3 font-medium">File</th><th className="px-4 py-3 font-medium">Attached To</th><th className="px-4 py-3 font-medium">Size</th><th className="px-4 py-3 font-medium">Uploaded</th><th className="px-4 py-3" /></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {assets.map((a) => (
              <tr key={a.id} className="bg-surface">
                <td className="px-4 py-3 text-ink">{a.fileName}</td>
                <td className="px-4 py-3 text-ink-muted">{items.find((i) => i.id === a.contentId)?.title ?? '—'}</td>
                <td className="px-4 py-3 text-ink-faint">{a.sizeKB} KB</td>
                <td className="px-4 py-3 text-ink-faint">{new Date(a.uploadedAt).toLocaleString()}</td>
                <td className="px-4 py-3 text-right"><button onClick={() => remove(a.id)} className="text-xs font-medium text-error hover:underline">Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {assets.length === 0 && <p className="p-8 text-center text-sm text-ink-faint">No media uploaded yet.</p>}
      </div>
    </div>
  )
}
