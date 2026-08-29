import type { CADDrawing } from '@/types/content'
import { Modal } from '../ui/Modal'
import { GeneratedArt } from '../visuals/GeneratedArt'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Badge'
import { formatDate, formatFileSize } from '@/lib/format'
import { triggerDownload } from '@/lib/download'
import { useToast } from '@/lib/toast-context'

export function CadLightbox({ item, onClose }: { item: CADDrawing | null; onClose: () => void }) {
  const { push } = useToast()
  if (!item) return null
  return (
    <Modal open={!!item} onClose={onClose} title={item.title} wide>
      <div className="overflow-hidden rounded-xl border border-border">
        <GeneratedArt seed={item.slug} kind="cad" accent={item.accent} className="h-full max-h-[55vh] w-full" />
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>{item.discipline}</Tag>
            {item.software.map((s) => <Tag key={s}>{s}</Tag>)}
          </div>
          <p className="mt-3 max-w-lg text-sm text-ink-muted">{item.description}</p>
          <p className="mt-3 font-mono text-xs text-ink-faint">Drafted {formatDate(item.publishedAt)}</p>
        </div>
        {item.downloadable && (
          <Button
            onClick={() => {
              triggerDownload(item, `${item.slug}.dwg`)
              push('Drawing download started', 'success')
            }}
          >
            Download {item.fileSizeMB ? `(${formatFileSize(item.fileSizeMB)})` : ''}
          </Button>
        )}
      </div>
    </Modal>
  )
}
