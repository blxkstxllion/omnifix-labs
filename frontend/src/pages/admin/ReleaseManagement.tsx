import { useState } from 'react'
import { getByKindIncludingDrafts, updateItem, useContentStore } from '@/lib/content-store'
import type { Software } from '@/types/content'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { formatDate, formatFileSize } from '@/lib/format'
import { useToast } from '@/lib/toast-context'

export default function ReleaseManagement() {
  useContentStore()
  const { push } = useToast()
  const items = getByKindIncludingDrafts<Software>('software')
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? '')
  const selected = items.find((i) => i.id === selectedId) ?? items[0]

  const [version, setVersion] = useState('')
  const [changelog, setChangelog] = useState('')
  const [platform, setPlatform] = useState<'Windows' | 'macOS' | 'Linux'>('Windows')
  const [architecture, setArchitecture] = useState<'x64' | 'arm64'>('x64')
  const [sizeMB, setSizeMB] = useState(20)

  if (!selected) return <p className="text-sm text-ink-muted">No software published yet. Add one from Content Management first.</p>

  function publishRelease(e: React.FormEvent) {
    e.preventDefault()
    if (!version.trim()) return
    const fileName = `${selected.slug}-${version}-${platform.toLowerCase()}-${architecture}.${platform === 'macOS' ? 'dmg' : platform === 'Linux' ? 'AppImage' : 'exe'}`
    const newRelease = {
      version, date: new Date().toISOString().slice(0, 10),
      changelog: changelog.split('\n').map((l) => l.trim()).filter(Boolean),
      files: [{ platform, architecture, sizeMB, fileName }],
    }
    updateItem(selected.id, { releases: [newRelease, ...selected.releases] } as Partial<Software>)
    push(`${selected.title} v${version} published`, 'success')
    setVersion(''); setChangelog('')
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Release Management</h1>
        <p className="mt-1 text-sm text-ink-muted">Publish new versions and review release history.</p>
      </div>

      <Select label="Software" value={selected.id} onChange={(e) => setSelectedId(e.target.value)} className="max-w-xs">
        {items.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
      </Select>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={publishRelease} className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Publish New Release</h2>
          <Input label="Version" required placeholder="1.3.0" value={version} onChange={(e) => setVersion(e.target.value)} />
          <Textarea label="Changelog" hint="One item per line" value={changelog} onChange={(e) => setChangelog(e.target.value)} />
          <div className="grid grid-cols-3 gap-3">
            <Select label="Platform" value={platform} onChange={(e) => setPlatform(e.target.value as 'Windows' | 'macOS' | 'Linux')}>
              <option>Windows</option><option>macOS</option><option>Linux</option>
            </Select>
            <Select label="Architecture" value={architecture} onChange={(e) => setArchitecture(e.target.value as 'x64' | 'arm64')}>
              <option value="x64">x64</option><option value="arm64">arm64</option>
            </Select>
            <Input label="Size (MB)" type="number" min={1} value={sizeMB} onChange={(e) => setSizeMB(Number(e.target.value))} />
          </div>
          <Button type="submit" className="self-start">Publish Release</Button>
        </form>

        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-faint">Release History — {selected.title}</h2>
          <div className="mt-4 flex flex-col gap-4 max-h-96 overflow-y-auto">
            {selected.releases.map((r) => (
              <div key={r.version} className="border-b border-border pb-3 last:border-0">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-ink">v{r.version}</span>
                  <span className="text-ink-faint">{formatDate(r.date)}</span>
                </div>
                <ul className="mt-1.5 flex flex-col gap-1">
                  {r.changelog.map((c, i) => <li key={i} className="text-xs text-ink-muted">– {c}</li>)}
                </ul>
                <p className="mt-1.5 text-[11px] text-ink-faint">{r.files.map((f) => `${f.platform} (${formatFileSize(f.sizeMB)})`).join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
