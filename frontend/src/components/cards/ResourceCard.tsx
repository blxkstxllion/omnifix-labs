import type { Resource } from '@/types/content'
import { formatDate, formatFileSize } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { Button } from '../ui/Button'
import { useToast } from '@/lib/toast-context'

const TYPE_ICON: Record<Resource['type'], string> = {
  Template: 'M4 4h16v16H4zM4 10h16',
  Document: 'M6 3h9l5 5v13H6zM14 3v5h5',
  Checklist: 'M9 11l2 2 4-4M4 4h16v16H4z',
  Tool: 'M14.7 6.3a4 4 0 0 1-5.4 5.4L5 16l3 3 4.3-4.3a4 4 0 0 1 5.4-5.4z',
  Reference: 'M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
}

export function ResourceCard({ item }: { item: Resource }) {
  const { push } = useToast()
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d={TYPE_ICON[item.type]} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-ink-faint">{item.type}</span>
        </div>
        <h3 className="mt-1.5 font-display text-base font-semibold text-ink">{item.title}</h3>
        <p className="mt-1 text-sm text-ink-muted">{item.description}</p>
        <p className="mt-2 font-mono text-[11px] text-ink-faint">{formatFileSize(item.fileSizeMB)} · {formatDate(item.publishedAt)}</p>
      </div>
      <Button
        size="sm"
        variant="secondary"
        className="shrink-0"
        onClick={() => {
          triggerDownload(item, `${item.slug}.pdf`)
          push(`${item.title} — download started`, 'success')
        }}
      >
        Download
      </Button>
    </div>
  )
}
